import { SchematicTestRunner } from '@angular-devkit/schematics/testing';
import assert from 'node:assert';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, it } from 'node:test';
import { resolveLocalStylesheetImports } from './stylesheet-dependencies';
import { cleanupComponentMigrationTest, ComponentMigrationTestContext, setupComponentMigrationTest } from './testing';

describe('component migration stylesheet dependencies', () => {
  const runner = new SchematicTestRunner('schematics', require.resolve('../../collection.json'));
  let context: ComponentMigrationTestContext;

  beforeEach(() => {
    context = setupComponentMigrationTest(runner, join(__dirname, '..'));
  });

  afterEach(() => {
    cleanupComponentMigrationTest(context);
  });

  it('resolves relative, importer-relative, and include-path CSS and SCSS imports', () => {
    for (const filePath of [
      '/src/_relative.scss',
      '/src/_local.scss',
      '/src/_legacy.scss',
      '/src/plain.css',
      '/libs/theme/_shared.scss',
      '/libs/theme/_forwarded.scss',
      '/libs/theme/indexed/_index.scss'
    ]) {
      context.tree.create(filePath, '');
    }

    const imports = resolveLocalStylesheetImports(
      context.tree,
      'src/styles.scss',
      [
        "@use './relative';",
        "@use 'local';",
        "@use 'shared';",
        "@forward 'forwarded';",
        "@use 'indexed';",
        "@import 'legacy';",
        "@import url('./plain.css?raw');"
      ].join('\n'),
      ['libs/theme']
    );

    assert.deepEqual(imports, [
      'src/_relative.scss',
      'src/_local.scss',
      'libs/theme/_shared.scss',
      'libs/theme/_forwarded.scss',
      'libs/theme/indexed/_index.scss',
      'src/_legacy.scss',
      'src/plain.css'
    ]);
  });

  it('ignores built-in, remote, interpolated, minified, package, and outside-workspace dependencies', () => {
    context.tree.create('/node_modules/@example/styles/_index.scss', '');
    context.tree.create('/src/vendor.min.css', '');
    context.tree.create('/outside.scss', '');

    const imports = resolveLocalStylesheetImports(
      context.tree,
      'styles.scss',
      [
        "@use 'sass:map';",
        "@use 'https://example.com/theme';",
        "@use '#{dynamic}';",
        "@use '~legacy-package';",
        "@use '@example/styles';",
        "@import './src/vendor.min.css';",
        "@use '../outside';"
      ].join('\n'),
      ['node_modules']
    );

    assert.deepEqual(imports, []);
  });
});
