import { SchematicTestRunner } from '@angular-devkit/schematics/testing';
import assert from 'node:assert';
import { afterEach, beforeEach, describe, it } from 'node:test';
import {
  cleanupComponentMigrationTest,
  ComponentMigrationTestContext,
  expectSchematicIdempotent,
  expectTestCaseOutputFile,
  setupComponentMigrationTest
} from '../shared/testing';

describe('migrate-toast schematic', () => {
  const runner = new SchematicTestRunner('schematics', require.resolve('../../collection.json'));
  let context: ComponentMigrationTestContext;

  beforeEach(() => {
    context = setupComponentMigrationTest(runner, __dirname);
  });

  afterEach(() => {
    cleanupComponentMigrationTest(context);
  });

  it('counts toast usages without reporting other component migrations', async () => {
    await runner.runSchematic('migrate-toast', { project: 'app', scan: true }, context.tree);

    assert.ok(context.logs.includes('toast: 39 usages'));
    assert.ok(!context.logs.some((message) => message.startsWith('alert:')));
  });

  it('renames toasts, maps legacy inputs, outputs, and classes, and updates toast imports', async () => {
    await runner.runSchematic('migrate-toast', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'mechanical-toast.component.ts');
  });

  it('replaces hand-written close buttons with the closable input', async () => {
    await runner.runSchematic('migrate-toast', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'close-button-toast.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'non-standalone-toast.component.html');
  });

  it('flags toasts that have an action and auto-hide', async () => {
    await runner.runSchematic('migrate-toast', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'action-autohide-toast.component.ts');
  });

  it('converts legacy type class logic to the type input and reports the rest', async () => {
    await runner.runSchematic('migrate-toast', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'dynamic-toast.component.ts');
  });

  it('migrates programmatic toast usages and reports unsupported members', async () => {
    await runner.runSchematic('migrate-toast', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'programmatic-toast.component.ts');
  });

  it('replaces legacy toast modules in the declaring NgModule', async () => {
    await runner.runSchematic('migrate-toast', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'non-standalone-toast.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'non-standalone-toast.module.ts');
  });

  it('keeps legacy toast modules that are still needed and marks them for review', async () => {
    await runner.runSchematic('migrate-toast', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'legacy-module-import-toast.module.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'unknown-scope-toast.module.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'indirect-imports-toast.component.ts');
  });

  it('removes legacy toast modules from scopes that no longer render a toast', async () => {
    await runner.runSchematic('migrate-toast', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'unused-module-toast.module.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'unused-standalone-toast.component.ts');
  });

  it('marks legacy toast style selectors for review', async () => {
    await runner.runSchematic('migrate-toast', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'mechanical-toast.component.scss');
    assert.match(context.tree.readContent('/.df-migration/toast/guide.md'), /### `toast\.style`/);
  });

  it('marks legacy toast config usage for human review', async () => {
    await runner.runSchematic('migrate-toast', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'config-toast.ts');
  });

  it('is idempotent', async () => {
    await expectSchematicIdempotent(runner, 'migrate-toast', context);
  });
});
