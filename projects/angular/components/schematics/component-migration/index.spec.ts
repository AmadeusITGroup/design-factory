import { SchematicTestRunner } from '@angular-devkit/schematics/testing';
import assert from 'node:assert';
import { afterEach, beforeEach, describe, it } from 'node:test';
import * as ts from 'typescript';
import {
  cleanupComponentMigrationTest,
  ComponentMigrationTestContext,
  setupComponentMigrationTest
} from './shared/testing';
import { migrateProjectComponentTemplates } from './shared/migrate-project';
import { logComponentMigrationNextSteps } from './next-steps';
import { addNamedImports, removeNamedImports } from './shared/import-edits';
import { applyTemplateEdits } from './shared/template-edits';
import { findComponentMetadata } from './shared/angular-component';

function createSourceFile(content: string): ts.SourceFile {
  return ts.createSourceFile('test.ts', content, ts.ScriptTarget.Latest, true);
}

describe('component migration import edits', () => {
  it('preserves whitespace-only lines when there are no template edits', () => {
    const content = '<span>Before</span>\n    \n<span>After</span>\n';

    assert.equal(applyTemplateEdits(content, []), content);
  });

  it('adds named imports to an existing empty named import declaration', () => {
    const content = "import {} from '@design-factory/angular/button';\n";
    const edits = addNamedImports(createSourceFile(content), '@design-factory/angular/button', ['DfButton']);

    assert.equal(applyTemplateEdits(content, edits), "import { DfButton } from '@design-factory/angular/button';\n");
  });

  it('removes adjacent named imports without overlapping edits', () => {
    const content = "import { NgbAlert, NgbAlertModule, NgbTooltip } from '@ng-bootstrap/ng-bootstrap';\n";
    const edits = removeNamedImports(createSourceFile(content), '@ng-bootstrap/ng-bootstrap', [
      'NgbAlert',
      'NgbAlertModule'
    ]);

    assert.equal(applyTemplateEdits(content, edits), "import { NgbTooltip } from '@ng-bootstrap/ng-bootstrap';\n");
  });
});

describe('component migration Angular helpers', () => {
  it('finds Component metadata when another decorator comes first', () => {
    const sourceFile = createSourceFile(`
      @OtherDecorator({ value: true })
      @Component({ selector: 'app-test', template: '' })
      class TestComponent {}
    `);
    const component = sourceFile.statements.find(ts.isClassDeclaration)!;
    const metadata = findComponentMetadata(component);

    assert.match(metadata?.getText(sourceFile) ?? '', /selector: 'app-test'/);
  });
});

describe('component-migration schematic', () => {
  const runner = new SchematicTestRunner('schematics', require.resolve('../collection.json'));
  let context: ComponentMigrationTestContext;

  beforeEach(() => {
    context = setupComponentMigrationTest(runner, __dirname);
  });

  afterEach(() => {
    cleanupComponentMigrationTest(context);
  });

  it('counts registered component usages in project templates', async () => {
    await runner.runSchematic('component-migration', { project: 'app' }, context.tree);

    assert.ok(context.logs.includes('Design Factory component migration scan for project "app"'));
    assert.ok(context.logs.includes('alert: 2 usages'));
    assert.ok(context.logs.includes('badge: 0 usages'));
    assert.ok(context.logs.includes('button: 2 usages'));
    assert.ok(context.logs.includes('popover: 0 usages'));
  });

  it('uses the only migratable project when project is omitted', async () => {
    await runner.runSchematic('component-migration', {}, context.tree);

    assert.ok(context.logs.includes('Design Factory component migration scan for project "app"'));
    assert.ok(context.logs.includes('alert: 2 usages'));
    assert.ok(context.logs.includes('button: 2 usages'));
    assert.ok(context.logs.includes('popover: 0 usages'));
  });

  it('discovers an explicit Nx project without relying on the target name', async () => {
    context.tree.delete('/angular.json');
    context.tree.create('/nx.json', JSON.stringify({}));
    context.tree.create(
      '/packages/app/project.json',
      JSON.stringify({
        name: 'app',
        sourceRoot: 'src',
        targets: {
          compile: {
            options: {
              tsConfig: './tsconfig.app.json'
            }
          }
        }
      })
    );

    await runner.runSchematic('component-migration', {}, context.tree);

    assert.ok(context.logs.includes('Design Factory component migration scan for project "app"'));
    assert.ok(context.logs.includes('alert: 2 usages'));
    assert.ok(context.logs.includes('button: 2 usages'));
  });

  it('warns when selecting between ambiguous non-build TypeScript configurations', async () => {
    context.tree.create('/tsconfig.other.json', context.tree.readContent('/tsconfig.app.json'));
    context.tree.overwrite(
      '/angular.json',
      JSON.stringify({
        version: 1,
        projects: {
          app: {
            root: '',
            sourceRoot: 'src',
            architect: {
              compile: {
                configurations: {
                  first: { tsConfig: './tsconfig.app.json' },
                  second: { tsConfig: './tsconfig.other.json' }
                }
              }
            }
          }
        }
      })
    );

    await runner.runSchematic('component-migration', {}, context.tree);

    assert.ok(
      context.logs.includes(
        'Project "app" has multiple valid TypeScript configurations and no base or default configuration; using "tsconfig.app.json" from target "compile" configuration "first".'
      )
    );
  });

  it('lists migratable projects when project is omitted in a multi-project workspace', async () => {
    context.tree.overwrite(
      '/angular.json',
      JSON.stringify({
        version: 1,
        projects: {
          app: {
            root: '',
            sourceRoot: 'src',
            architect: {
              build: {
                options: {
                  tsConfig: './tsconfig.app.json'
                }
              }
            }
          },
          admin: {
            root: '',
            sourceRoot: 'src',
            architect: {
              build: {
                options: {
                  tsConfig: './tsconfig.app.json'
                }
              }
            }
          }
        }
      })
    );

    await assert.rejects(
      runner.runSchematic('component-migration', {}, context.tree),
      /The "project" option is required because this workspace has multiple migratable projects\. Run again with the project you want to migrate:\n\n {2}--project=app\n {2}--project=admin\n\nOr run every migratable project with:\n\n {2}--all/
    );
  });

  it('lists migratable projects when project does not exist', async () => {
    await assert.rejects(
      runner.runSchematic('component-migration', { project: 'missing' }, context.tree),
      /Project "missing" does not exist or does not have a TypeScript configuration\. Run again with the project you want to migrate:\n\n {2}--project=app\n\nOr run every migratable project with:\n\n {2}--all/
    );
  });

  it('scans all migratable projects without double-counting shared source files', async () => {
    context.tree.overwrite(
      '/angular.json',
      JSON.stringify({
        version: 1,
        projects: {
          app: {
            root: '',
            sourceRoot: 'src',
            architect: {
              build: {
                options: {
                  tsConfig: './tsconfig.app.json'
                }
              }
            }
          },
          admin: {
            root: '',
            sourceRoot: 'src',
            architect: {
              build: {
                options: {
                  tsConfig: './tsconfig.app.json'
                }
              }
            }
          }
        }
      })
    );

    await runner.runSchematic('component-migration', { all: true }, context.tree);

    assert.ok(context.logs.includes('Design Factory component migration scan for 2 projects'));
    assert.ok(context.logs.includes('alert: 2 usages'));
    assert.ok(context.logs.includes('button: 2 usages'));
  });

  it('applies template edits to external and inline templates', async () => {
    const result = await migrateProjectComponentTemplates(context.tree, 'app', {
      id: 'generic',
      countLegacyTemplateUsages: () => 0,
      migrateTemplate: (template) => ({
        content: template.replaceAll('data-generic-before', 'data-generic-after'),
        changes: template.includes('data-generic-before') ? 1 : 0
      })
    });

    assert.deepEqual(result, {
      analyzedSourceFiles: 1,
      analyzedComponents: 2,
      analyzedTemplates: 2,
      analyzedStylesheets: 0,
      changedTemplates: 2,
      changedStylesheets: 0,
      changes: 2,
      changedFiles: ['app.component.html', 'app.component.ts'],
      hasLegacyUsages: false
    });
    assert.match(context.tree.readContent('/app.component.html'), /data-generic-after/);
    assert.match(context.tree.readContent('/app.component.ts'), /data-generic-after/);
  });

  it('augments the AI migration handoff when multiple component migrations run', async () => {
    await runner.runSchematic('migrate-alert', { project: 'app' }, context.tree);
    await runner.runSchematic('migrate-button', { project: 'app' }, context.tree);

    assert.ok(context.tree.exists('/.df-migration/prompt.md'));
    assert.ok(context.tree.exists('/.df-migration/alert/guide.md'));
    assert.ok(context.tree.exists('/.df-migration/button/guide.md'));
    assert.match(context.tree.readContent('/.df-migration/prompt.md'), /\.df-migration\/button\/guide\.md/);
    assert.match(
      context.tree.readContent('/.df-migration/prompt.md'),
      /Work only in the unstaged working tree[\s\S]+every AI edit must appear only in the unstaged diff/
    );
    assert.ok(runner.tasks.some((task) => task.name === 'run-schematic'));
  });

  it('does not write the AI migration handoff when a project has no legacy usages', async () => {
    await runner.runSchematic('migrate-slider', { project: 'app' }, context.tree);

    assert.ok(!context.tree.exists('/.df-migration/prompt.md'));
    assert.ok(!context.tree.exists('/.df-migration/slider/guide.md'));
  });

  it('prints a short message instead of the next steps when no handoff was written', () => {
    logComponentMigrationNextSteps({ logger: runner.logger } as never, {
      componentId: 'list-group',
      handoffWritten: false,
      analyzedSourceFiles: 9,
      analyzedComponents: 8,
      analyzedTemplates: 7,
      analyzedStylesheets: 0,
      changedTemplates: 0,
      changedStylesheets: 0,
      changes: 0
    });

    assert.deepEqual(context.logs, ['list-group: no legacy usages found in 9 source files. AI handoff not written.']);
  });

  it('prints component migration next steps', () => {
    logComponentMigrationNextSteps({ logger: runner.logger } as never, {
      componentId: 'button',
      handoffWritten: true,
      analyzedSourceFiles: 9,
      analyzedComponents: 8,
      analyzedTemplates: 7,
      analyzedStylesheets: 6,
      changedTemplates: 2,
      changedStylesheets: 3,
      changes: 11
    });

    assert.ok(context.logs.includes('======================================================================'));
    assert.ok(context.logs.includes('Design Factory migration next steps'));
    assert.ok(
      context.logs.includes('Latest deterministic run (button): 2 templates and 3 stylesheets changed, 11 edits.')
    );
    assert.ok(context.logs.includes('Analyzed 9 source files, 8 components, 7 templates, and 6 stylesheets.'));
    assert.ok(
      context.logs.includes('AI handoff updated in .df-migration/. It includes every generated component guide.')
    );
    assert.ok(context.logs.includes('Migration guide: https://design-factory.amadeus.net/get-started/migrate'));
  });
});
