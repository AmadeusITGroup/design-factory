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

const SEPARATOR_TODO_CODES = [
  'separator.review',
  'separator.style',
  'separator.custom-styles',
  'separator.non-visual-hr',
  'separator.dynamic-orientation',
  'separator.non-empty',
  'separator.indirect-component-imports'
];

function assertOrderMigration(output: string) {
  assert.match(output, /<df-dropdown #dropdownMenu>/);
  assert.match(output, /<df-separator \/>/);
  assert.ok(!output.includes('<hr class="dropdown-divider"'));
  assert.ok(!output.includes('dropdown.rich-menu'));
  assert.match(output, /TODO\(df-migration separator\.style\): \[human\]/);
  assert.ok(!output.includes('TODO(df-migration dropdown.style)'));
  assert.equal(output.match(/DfSeparator/g)?.length, 2);
  assert.equal(output.match(/DfDropdown,/g)?.length, 2);
}

describe('migrate-separator schematic', () => {
  const runner = new SchematicTestRunner('schematics', require.resolve('../../collection.json'));
  let context: ComponentMigrationTestContext;

  beforeEach(() => {
    context = setupComponentMigrationTest(runner, __dirname);
  });

  afterEach(() => {
    cleanupComponentMigrationTest(context);
  });

  it('counts separator usages without reporting other component migrations', async () => {
    await runner.runSchematic('migrate-separator', { project: 'app', scan: true }, context.tree);

    assert.ok(context.logs.includes('separator: 17 usages'));
    assert.ok(!context.logs.some((message) => message.startsWith('dropdown:')));
  });

  it('migrates deterministic separator markup, spacing, semantics, and imports', async () => {
    await runner.runSchematic('migrate-separator', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'mechanical-separator.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'skipped-separator.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'indirect-separator.component.ts');
  });

  it('marks representative separator style selectors for review', async () => {
    await runner.runSchematic('migrate-separator', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'mechanical-separator.component.scss');
    assert.match(context.tree.readContent('/.df-migration/separator/guide.md'), /### `separator\.style`/);
    assert.match(
      context.tree.readContent('/mechanical-separator.component.scss'),
      /TODO\(df-migration separator\.style\): \[human\]/
    );
  });

  it('does not duplicate edits or TODOs when run repeatedly', async () => {
    await expectSchematicIdempotent(runner, 'migrate-separator', context);
  });

  it('adds separator imports to the declaring module for non-standalone components', async () => {
    await runner.runSchematic('migrate-separator', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'non-standalone-separator.component.html');
    expectTestCaseOutputFile(context.tree, __dirname, 'non-standalone-separator.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'non-standalone-separator.module.ts');
  });

  it('covers every separator TODO code in unit fixtures', async () => {
    await runner.runSchematic('migrate-separator', { project: 'app' }, context.tree);

    const output = [
      '/mechanical-separator.component.ts',
      '/mechanical-separator.component.scss',
      '/skipped-separator.component.ts',
      '/indirect-separator.component.ts'
    ]
      .map((filePath) => context.tree.readContent(filePath))
      .join('\n');

    for (const code of SEPARATOR_TODO_CODES) {
      assert.ok(output.includes(`TODO(df-migration ${code})`), code);
    }
  });

  it('supports running dropdown migration before separator migration', async () => {
    await runner.runSchematic('migrate-dropdown', { project: 'app' }, context.tree);
    await runner.runSchematic('migrate-separator', { project: 'app' }, context.tree);

    assertOrderMigration(context.tree.readContent('/order-separator.component.ts'));
  });

  it('supports running separator migration before dropdown migration', async () => {
    await runner.runSchematic('migrate-separator', { project: 'app' }, context.tree);
    await runner.runSchematic('migrate-dropdown', { project: 'app' }, context.tree);

    assertOrderMigration(context.tree.readContent('/order-separator.component.ts'));
  });
});
