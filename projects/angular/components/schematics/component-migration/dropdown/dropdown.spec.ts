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

const DROPDOWN_TODO_CODES = [
  'dropdown.review',
  'dropdown.style',
  'dropdown.structure',
  'dropdown.dynamic-toggle-class',
  'dropdown.auto-close',
  'dropdown.anchor',
  'dropdown.split',
  'dropdown.datepicker',
  'dropdown.rich-menu',
  'dropdown.custom-positioning',
  'dropdown.custom-menu-classes',
  'dropdown.unsupported-item-host',
  'dropdown.icon-only-accessible-name',
  'dropdown.btn-link-toggle',
  'dropdown.programmatic-api',
  'dropdown.legacy-import',
  'dropdown.indirect-component-imports'
];

describe('migrate-dropdown schematic', () => {
  const runner = new SchematicTestRunner('schematics', require.resolve('../../collection.json'));
  let context: ComponentMigrationTestContext;

  beforeEach(() => {
    context = setupComponentMigrationTest(runner, __dirname);
  });

  afterEach(() => {
    cleanupComponentMigrationTest(context);
  });

  it('counts dropdown usages without reporting other component migrations', async () => {
    await runner.runSchematic('migrate-dropdown', { project: 'app', scan: true }, context.tree);

    assert.ok(context.logs.includes('dropdown: 24 usages'));
    assert.ok(!context.logs.some((message) => message.startsWith('alert:')));
    assert.ok(!context.logs.some((message) => message.startsWith('button:')));
    assert.ok(!context.logs.some((message) => message.startsWith('tooltip:')));
  });

  it('migrates deterministic dropdown structure, attributes, items, and imports while preserving separators', async () => {
    await runner.runSchematic('migrate-dropdown', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'mechanical-dropdown.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'existing-separator-dropdown.component.ts');
  });

  it('marks representative dropdown style selectors for review', async () => {
    await runner.runSchematic('migrate-dropdown', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'mechanical-dropdown.component.scss');
    assert.match(context.tree.readContent('/.df-migration/dropdown/guide.md'), /### `dropdown\.style`/);
    assert.match(
      context.tree.readContent('/mechanical-dropdown.component.scss'),
      /TODO\(df-migration dropdown\.style\): \[human\]/
    );
    assert.ok(!context.tree.readContent('/mechanical-dropdown.component.scss').includes('uses .dropdown-menu-custom'));
  });

  it('leaves unsupported dropdown patterns for AI or manual migration', async () => {
    await runner.runSchematic('migrate-dropdown', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'skipped-dropdown.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'programmatic-dropdown.component.ts');
  });

  it('does not duplicate TODOs when run repeatedly', async () => {
    await expectSchematicIdempotent(runner, 'migrate-dropdown', context);
  });

  it('covers every dropdown TODO code in unit fixtures', async () => {
    await runner.runSchematic('migrate-dropdown', { project: 'app' }, context.tree);

    const output = [
      '/mechanical-dropdown.component.ts',
      '/skipped-dropdown.component.ts',
      '/programmatic-dropdown.component.ts',
      '/non-standalone-dropdown.module.ts',
      '/local-imports-array-dropdown.component.ts',
      '/mechanical-dropdown.component.scss'
    ]
      .map((filePath) => context.tree.readContent(filePath))
      .join('\n');

    for (const code of DROPDOWN_TODO_CODES) {
      assert.ok(output.includes(`TODO(df-migration ${code})`), code);
    }
  });

  it('adds dropdown imports to the declaring module for non-standalone components', async () => {
    await runner.runSchematic('migrate-dropdown', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'non-standalone-dropdown.component.html');
    expectTestCaseOutputFile(context.tree, __dirname, 'non-standalone-dropdown.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'non-standalone-dropdown.module.ts');
  });

  it('leaves local component imports arrays for second-pass migration', async () => {
    await runner.runSchematic('migrate-dropdown', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'local-imports-array-dropdown.component.ts');
  });

  it('leaves unused legacy dropdown modules for second-pass cleanup', async () => {
    await runner.runSchematic('migrate-dropdown', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'unused-module-dropdown.component.ts');
  });

  it('marks legacy dropdown config usage for human review', async () => {
    await runner.runSchematic('migrate-dropdown', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'config-dropdown.ts');
  });
});
