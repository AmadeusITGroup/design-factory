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

const TOGGLE_TODO_CODES = [
  'toggle.review',
  'toggle.nested-label-pattern',
  'toggle.indeterminate-state',
  'toggle.success-variant',
  'toggle.unsupported-structure',
  'toggle.indirect-component-imports',
  'toggle.style'
];

describe('migrate-toggle schematic', () => {
  const runner = new SchematicTestRunner('schematics', require.resolve('../../collection.json'));
  let context: ComponentMigrationTestContext;

  beforeEach(() => {
    context = setupComponentMigrationTest(runner, __dirname);
  });

  afterEach(() => {
    cleanupComponentMigrationTest(context);
  });

  it('counts legacy toggle wrappers without reporting other component migrations', async () => {
    await runner.runSchematic('migrate-toggle', { project: 'app', scan: true }, context.tree);

    assert.ok(context.logs.includes('toggle: 47 usages'));
    assert.ok(!context.logs.some((message) => message.startsWith('alert:')));
  });

  it('migrates canonical named toggles from the deprecated portal demos', async () => {
    await runner.runSchematic('migrate-toggle', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'canonical-toggle.component.ts');
  });

  it('migrates standard form toggles while preserving their labels', async () => {
    await runner.runSchematic('migrate-toggle', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'standard-toggle.component.ts');
  });

  it('preserves ambiguous release-test patterns for AI-assisted migration', async () => {
    await runner.runSchematic('migrate-toggle', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'skipped-toggle.component.ts');
  });

  it('marks indirect imports for the AI-assisted migration pass', async () => {
    await runner.runSchematic('migrate-toggle', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'indirect-imports-toggle.component.ts');
    assert.match(
      context.tree.readContent('/.df-migration/toggle/guide.md'),
      /### `toggle\.indirect-component-imports`/
    );
    assert.ok(context.tree.exists('/.df-migration/prompt.md'));
  });

  it('adds toggle and label imports to the declaring NgModule', async () => {
    await runner.runSchematic('migrate-toggle', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'non-standalone-toggle.component.html');
    expectTestCaseOutputFile(context.tree, __dirname, 'non-standalone-toggle.module.ts');
  });

  it('adds one imports property when a standalone component has none', async () => {
    await runner.runSchematic('migrate-toggle', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'standalone-no-imports-toggle.component.ts');
  });

  it('marks representative toggle style selectors for review', async () => {
    await runner.runSchematic('migrate-toggle', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'canonical-toggle.component.scss');
    assert.match(context.tree.readContent('/.df-migration/toggle/guide.md'), /### `toggle\.style`/);
  });

  it('covers every toggle TODO code in unit fixtures', async () => {
    await runner.runSchematic('migrate-toggle', { project: 'app' }, context.tree);

    const output = [
      '/canonical-toggle.component.ts',
      '/canonical-toggle.component.scss',
      '/standard-toggle.component.ts',
      '/skipped-toggle.component.ts',
      '/indirect-imports-toggle.component.ts'
    ]
      .map((filePath) => context.tree.readContent(filePath))
      .join('\n');

    for (const code of TOGGLE_TODO_CODES) {
      assert.ok(output.includes(`TODO(df-migration ${code})`), code);
    }
  });

  it('does not duplicate deterministic changes or migration TODOs', async () => {
    await expectSchematicIdempotent(runner, 'migrate-toggle', context);
  });
});
