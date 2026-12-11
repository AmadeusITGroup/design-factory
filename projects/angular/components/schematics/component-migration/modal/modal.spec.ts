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

const MODAL_TODO_CODES = [
  'modal.accessibility',
  'modal.action-handler',
  'modal.active-instances',
  'modal.active-modal',
  'modal.backdrop',
  'modal.before-dismiss',
  'modal.close-label',
  'modal.component-instance',
  'modal.config',
  'modal.constructor-injection',
  'modal.container',
  'modal.custom-class',
  'modal.custom-header',
  'modal.dismiss-reason',
  'modal.dismissal-policy',
  'modal.dynamic-structure',
  'modal.focus',
  'modal.fullscreen',
  'modal.header-required',
  'modal.indirect-component-imports',
  'modal.legacy-import',
  'modal.lifecycle',
  'modal.options',
  'modal.outcome',
  'modal.review',
  'modal.scrolling',
  'modal.style',
  'modal.update',
  'modal.width'
];

describe('migrate-modal schematic', () => {
  const runner = new SchematicTestRunner('schematics', require.resolve('../../collection.json'));
  let context: ComponentMigrationTestContext;

  beforeEach(() => {
    context = setupComponentMigrationTest(runner, __dirname);
  });

  afterEach(() => {
    cleanupComponentMigrationTest(context);
  });

  it('counts modal template usages without reporting other migrations', async () => {
    await runner.runSchematic('migrate-modal', { project: 'app', scan: true }, context.tree);

    assert.ok(context.logs.includes('modal: 17 usages'));
    assert.ok(!context.logs.some((message) => message.startsWith('alert:')));
  });

  it('migrates canonical modal structure, actions, options, injection, and imports', async () => {
    await runner.runSchematic('migrate-modal', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'mechanical-modal.component.ts');
  });

  it('migrates service-only source files without requiring a component template', async () => {
    await runner.runSchematic('migrate-modal', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'service-only-modal.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'private-field-modal.ts');
  });

  it('adds imports to the declaring module for non-standalone modal content', async () => {
    await runner.runSchematic('migrate-modal', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'non-standalone-modal.component.html');
    expectTestCaseOutputFile(context.tree, __dirname, 'non-standalone-modal.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'non-standalone-modal.module.ts');
  });

  it('leaves unsupported structures and options with focused TODOs', async () => {
    await runner.runSchematic('migrate-modal', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'unsupported-modal.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'indirect-imports-modal.component.ts');
  });

  it('leaves config and non-content active-modal usage for manual migration', async () => {
    await runner.runSchematic('migrate-modal', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'config-modal.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'active-modal-test.ts');
  });

  it('marks representative modal style selectors without matching application class fragments', async () => {
    await runner.runSchematic('migrate-modal', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'mechanical-modal.component.scss');
    assert.ok(
      !context.tree.readContent('/mechanical-modal.component.scss').includes('uses .application-modal-content')
    );
  });

  it('does not duplicate changes or TODOs when run repeatedly', async () => {
    await expectSchematicIdempotent(runner, 'migrate-modal', context);
  });

  it('covers every modal TODO code in golden fixtures', async () => {
    await runner.runSchematic('migrate-modal', { project: 'app' }, context.tree);

    const output = [
      '/mechanical-modal.component.ts',
      '/unsupported-modal.component.ts',
      '/indirect-imports-modal.component.ts',
      '/active-modal-test.ts',
      '/config-modal.ts',
      '/mechanical-modal.component.scss'
    ]
      .map((filePath) => context.tree.readContent(filePath))
      .join('\n');

    for (const code of MODAL_TODO_CODES) {
      assert.ok(output.includes(`TODO(df-migration ${code})`), code);
    }
  });
});
