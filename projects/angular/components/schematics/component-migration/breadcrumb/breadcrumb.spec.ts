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

const BREADCRUMB_TODO_CODES = [
  'breadcrumb.review',
  'breadcrumb.previous-level',
  'breadcrumb.size-variant',
  'breadcrumb.aria-label',
  'breadcrumb.nav-attributes',
  'breadcrumb.dynamic-structure',
  'breadcrumb.dynamic-current-page',
  'breadcrumb.dynamic-active',
  'breadcrumb.non-navigation',
  'breadcrumb.style',
  'breadcrumb.indirect-component-imports'
];

describe('migrate-breadcrumb schematic', () => {
  const runner = new SchematicTestRunner('schematics', require.resolve('../../collection.json'));
  let context: ComponentMigrationTestContext;

  beforeEach(() => {
    context = setupComponentMigrationTest(runner, __dirname);
  });

  afterEach(() => {
    cleanupComponentMigrationTest(context);
  });

  it('counts breadcrumb usages without reporting other component migrations', async () => {
    await runner.runSchematic('migrate-breadcrumb', { project: 'app', scan: true }, context.tree);

    assert.ok(context.logs.includes('breadcrumb: 14 usages'));
    assert.ok(!context.logs.some((message) => message.startsWith('separator:')));
  });

  it('migrates static breadcrumb markup, semantics, icons, and imports', async () => {
    await runner.runSchematic('migrate-breadcrumb', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'mechanical-breadcrumb.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'indirect-breadcrumb.component.ts');
  });

  it('leaves non-navigation and container-dynamic-class breadcrumbs untouched with review TODOs', async () => {
    await runner.runSchematic('migrate-breadcrumb', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'skipped-breadcrumb.component.ts');
    const output = context.tree.readContent('/skipped-breadcrumb.component.ts');
    assert.ok(output.includes('<ul class="breadcrumb" [ngClass]="containerClass">'));
    assert.ok(output.includes(`<ul [class]="'breadcrumb' + extraClass">`));
    assert.ok(output.includes('<df-breadcrumb'));
  });

  it('marks legacy breadcrumb style selectors for review', async () => {
    await runner.runSchematic('migrate-breadcrumb', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'mechanical-breadcrumb.component.scss');
    assert.match(context.tree.readContent('/.df-migration/breadcrumb/guide.md'), /### `breadcrumb\.style`/);
  });

  it('adds breadcrumb imports to the declaring module for non-standalone components', async () => {
    await runner.runSchematic('migrate-breadcrumb', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'non-standalone-breadcrumb.component.html');
    expectTestCaseOutputFile(context.tree, __dirname, 'non-standalone-breadcrumb.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'non-standalone-breadcrumb.module.ts');
  });

  it('covers every breadcrumb TODO code in unit fixtures', async () => {
    await runner.runSchematic('migrate-breadcrumb', { project: 'app' }, context.tree);

    const output = [
      '/mechanical-breadcrumb.component.ts',
      '/mechanical-breadcrumb.component.scss',
      '/skipped-breadcrumb.component.ts',
      '/indirect-breadcrumb.component.ts'
    ]
      .map((filePath) => context.tree.readContent(filePath))
      .join('\n');

    for (const code of BREADCRUMB_TODO_CODES) {
      assert.ok(output.includes(`TODO(df-migration ${code})`), code);
    }
  });

  it('does not duplicate edits or TODOs when run repeatedly', async () => {
    await expectSchematicIdempotent(runner, 'migrate-breadcrumb', context);
  });
});
