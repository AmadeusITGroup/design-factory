import { normalize } from '@angular-devkit/core';
import { SchematicTestRunner } from '@angular-devkit/schematics/testing';
import assert from 'node:assert';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, it } from 'node:test';
import { migrateProjectComponentTemplates } from './migrate-project';
import { collectProjectResources } from './project-resources';
import { cleanupComponentMigrationTest, ComponentMigrationTestContext, setupComponentMigrationTest } from './testing';

function configureStyleProject(context: ComponentMigrationTestContext) {
  context.tree.overwrite(
    '/angular.json',
    JSON.stringify({
      version: 1,
      projects: {
        app: {
          root: 'apps/app',
          sourceRoot: 'apps/app/src',
          architect: {
            build: {
              options: {
                tsConfig: './tsconfig.app.json',
                styles: ['apps/app/src/styles.scss'],
                stylePreprocessorOptions: { includePaths: ['libs/theme'] }
              }
            }
          }
        }
      }
    })
  );
  context.tree.overwrite(
    '/app.component.ts',
    `
      import { Component } from '@angular/core';

      @Component({
        selector: 'app-root',
        template: '<p>No legacy template usage</p>',
        styles: ['.inline-one { color: red; }', \`.inline-two { color: blue; }\`],
        styleUrl: './app.component.scss',
        styleUrls: ['./app.component.scss', './extra.css', './libs/shared/referenced.scss']
      })
      export class AppComponent {}
    `
  );
  context.tree.create('/app.component.scss', '.component-style { color: red; }\n');
  context.tree.create('/extra.css', '.extra-style { color: red; }\n');
  context.tree.create('/apps/app/src/unreferenced.scss', '.local-only { color: red; }\n');
  context.tree.create('/apps/app/src/vendor.min.css', '.ignored { color: red; }\n');
  context.tree.create('/apps/app/src/styles.scss', "@use 'theme';\n.global-entry { color: red; }\n");
  context.tree.create('/libs/theme/_theme.scss', "@use './nested';\n.global-theme { color: red; }\n");
  context.tree.create('/libs/theme/_nested.scss', "@use 'theme';\n.global-nested { color: red; }\n");
  context.tree.create('/libs/shared/referenced.scss', "@use 'sibling';\n.referenced { color: red; }\n");
  context.tree.create('/libs/shared/_sibling.scss', '.referenced-sibling { color: red; }\n');
}

describe('component migration project stylesheet collection', () => {
  const runner = new SchematicTestRunner('schematics', require.resolve('../../collection.json'));
  let context: ComponentMigrationTestContext;

  beforeEach(() => {
    context = setupComponentMigrationTest(runner, join(__dirname, '..'));
    configureStyleProject(context);
  });

  afterEach(() => {
    cleanupComponentMigrationTest(context);
  });

  it('discovers lazy templates despite unresolved imports without adding tests or other projects', async () => {
    // Write to the host because TypeScript reads tsconfig and resolves imports from disk.
    const writeFile = (path: string, content: string) =>
      context.host.sync.write(normalize(path), new TextEncoder().encode(content).buffer);
    writeFile(
      '/tsconfig.app.json',
      JSON.stringify({
        extends: './tsconfig.json',
        compilerOptions: { module: 'nodenext', moduleResolution: 'nodenext' },
        files: ['apps/app/src/main.ts'],
        include: []
      })
    );
    writeFile(
      '/apps/app/src/main.ts',
      `export const routes = [
        { loadChildren: () => import('./lazy/lazy.module').then(m => m.LazyModule) },
        { loadComponent: (name: string) => import('./computed/' + name) }
      ];`
    );
    writeFile('/apps/app/src/lazy/lazy.module.ts', "export { LazyComponent as LazyModule } from './lazy.component';");
    writeFile(
      '/apps/app/src/lazy/lazy.component.ts',
      `import { Component } from '@angular/core';
       @Component({ templateUrl: './lazy.component.html' })
       export class LazyComponent {}`
    );
    writeFile('/apps/app/src/lazy/lazy.component.html', '<ngx-slider></ngx-slider>');
    const inlineComponent = `import { Component } from '@angular/core';
      @Component({ template: '<ngx-slider></ngx-slider>' })
      export class InlineComponent {}`;
    writeFile('/apps/app/src/computed/inline.component.ts', inlineComponent);
    for (const path of [
      '/apps/app/src/ignored.spec.ts',
      '/apps/app/src/ignored.test.ts',
      '/apps/app/src/ignored.d.ts',
      '/apps/app/src/dist/generated.ts',
      '/apps/app/src/node_modules/vendor/index.ts',
      '/apps/other/src/other.component.ts'
    ]) {
      writeFile(path, inlineComponent);
    }

    const resources = await collectProjectResources(context.tree, 'app');

    assert.ok(
      resources.program
        .getSemanticDiagnostics()
        .some((diagnostic) => diagnostic.code === 2307 && diagnostic.file?.fileName.endsWith('/main.ts'))
    );
    assert.deepEqual(
      resources.sourceResources.flatMap(({ templates }) => templates.map(({ filePath }) => filePath)).sort(),
      ['apps/app/src/computed/inline.component.ts', 'apps/app/src/lazy/lazy.component.html']
    );
    assert.equal(resources.sourceResources.length, 4);
  });

  it('collects component styles, global entries, and imported styles once', async () => {
    const resources = await collectProjectResources(context.tree, 'app', true);
    const externalPaths = resources.scannableStylesheets
      .filter((stylesheet) => !stylesheet.inline)
      .map((stylesheet) => stylesheet.filePath)
      .sort();
    const inlineStyles = resources.scannableStylesheets.filter((stylesheet) => stylesheet.inline);

    assert.deepEqual(externalPaths, [
      'app.component.scss',
      'apps/app/src/styles.scss',
      'extra.css',
      'libs/shared/_sibling.scss',
      'libs/shared/referenced.scss',
      'libs/theme/_nested.scss',
      'libs/theme/_theme.scss'
    ]);
    assert.deepEqual(
      inlineStyles.map((stylesheet) => stylesheet.content),
      ['.inline-one { color: red; }', '.inline-two { color: blue; }']
    );
    assert.deepEqual([...resources.globalStyleGraphPaths].sort(), [
      'apps/app/src/styles.scss',
      'libs/theme/_nested.scss',
      'libs/theme/_theme.scss'
    ]);
  });

  it('migrates an imported global stylesheet without local template usage', async () => {
    const result = await migrateProjectComponentTemplates(context.tree, 'app', {
      id: 'generic-style',
      countLegacyTemplateUsages: () => 0,
      migrateStyle: ({ content }) => ({
        content: content.replaceAll('color: red', 'color: migrated'),
        changes: content.includes('color: red') ? 1 : 0
      })
    });

    assert.equal(result.analyzedStylesheets, 3);
    assert.equal(result.changedStylesheets, 3);
    assert.match(context.tree.readContent('/apps/app/src/styles.scss'), /color: migrated/);
    assert.match(context.tree.readContent('/libs/theme/_theme.scss'), /color: migrated/);
    assert.match(context.tree.readContent('/libs/theme/_nested.scss'), /color: migrated/);
    assert.match(context.tree.readContent('/apps/app/src/unreferenced.scss'), /color: red/);
    assert.match(context.tree.readContent('/libs/shared/referenced.scss'), /color: red/);
  });

  it('migrates inline, referenced, and imported styles when the project has legacy usage', async () => {
    const result = await migrateProjectComponentTemplates(context.tree, 'app', {
      id: 'generic-style',
      countLegacyTemplateUsages: () => 1,
      migrateStyle: ({ content }) => ({
        content: content.replaceAll('color: red', 'color: migrated'),
        changes: content.includes('color: red') ? 1 : 0
      })
    });

    assert.equal(result.analyzedStylesheets, 9);
    assert.equal(result.changedStylesheets, 8);
    assert.match(context.tree.readContent('/app.component.ts'), /\.inline-one \{ color: migrated; \}/);
    assert.match(context.tree.readContent('/app.component.scss'), /color: migrated/);
    assert.match(context.tree.readContent('/apps/app/src/unreferenced.scss'), /color: red/);
    assert.match(context.tree.readContent('/libs/shared/_sibling.scss'), /color: migrated/);
  });
});
