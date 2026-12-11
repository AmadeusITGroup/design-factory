import { SchematicTestRunner } from '@angular-devkit/schematics/testing';
import assert from 'node:assert';
import { afterEach, beforeEach, describe, it } from 'node:test';
import {
  cleanupComponentMigrationTest,
  ComponentMigrationTestContext,
  expectTestCaseOutputFile,
  setupComponentMigrationTest
} from '../shared/testing';

describe('migrate-button schematic', () => {
  const runner = new SchematicTestRunner('schematics', require.resolve('../../collection.json'));
  let context: ComponentMigrationTestContext;

  beforeEach(() => {
    context = setupComponentMigrationTest(runner, __dirname);
  });

  afterEach(() => {
    cleanupComponentMigrationTest(context);
  });

  it('counts static legacy button candidates without reporting other component migrations', async () => {
    await runner.runSchematic('migrate-button', { project: 'app', scan: true }, context.tree);

    assert.ok(context.logs.includes('button: 56 usages'));
    assert.ok(!context.logs.some((message) => message.startsWith('alert:')));
  });

  it('migrates static button class combinations', async () => {
    await runner.runSchematic('migrate-button', { project: 'app' }, context.tree);

    assert.ok(!context.logs.some((message) => message.startsWith('Migrated files: ')));
    expectTestCaseOutputFile(context.tree, __dirname, 'default-button.component.ts');
  });

  it('marks representative button style selectors', async () => {
    await runner.runSchematic('migrate-button', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'default-button.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'default-button.component.scss');
    assert.match(context.tree.readContent('/.df-migration/button/guide.md'), /### `button\.style`/);
    assert.match(
      context.tree.readContent('/default-button.component.scss'),
      /TODO\(df-migration button\.style\): \[human\]/
    );
    assert.ok(!context.tree.readContent('/default-button.component.scss').includes('uses .btn-close'));
  });

  it('migrates button variants and appearances', async () => {
    await runner.runSchematic('migrate-button', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'variant-button.component.ts');
  });

  it('migrates button flags, links, and icon buttons', async () => {
    await runner.runSchematic('migrate-button', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'flag-button.component.ts');
  });

  it('leaves skipped button patterns unchanged', async () => {
    await runner.runSchematic('migrate-button', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'skipped-button.component.ts');
  });

  it('deduplicates button imports across multiple components in one file', async () => {
    await runner.runSchematic('migrate-button', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'multiple-button.component.ts');
  });

  it('migrates simple projected icon-only buttons and reports complex projected content', async () => {
    await runner.runSchematic('migrate-button', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'projected-icon-button.component.ts');
  });

  it('leaves indirect component imports for second-pass migration', async () => {
    await runner.runSchematic('migrate-button', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'indirect-imports-button.component.ts');
  });

  it('migrates buttons inside control flow blocks', async () => {
    await runner.runSchematic('migrate-button', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'control-flow-button.component.ts');
  });

  it('adds button imports to the declaring module for non-standalone components', async () => {
    await runner.runSchematic('migrate-button', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'non-standalone-button.component.html');
    expectTestCaseOutputFile(context.tree, __dirname, 'non-standalone-button.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'non-standalone-button.module.ts');
  });
});
