import { SchematicTestRunner } from '@angular-devkit/schematics/testing';
import assert from 'node:assert';
import { afterEach, beforeEach, describe, it } from 'node:test';
import {
  cleanupComponentMigrationTest,
  ComponentMigrationTestContext,
  expectTestCaseOutputFile,
  setupComponentMigrationTest
} from '../shared/testing';

describe('migrate-tooltip schematic', () => {
  const runner = new SchematicTestRunner('schematics', require.resolve('../../collection.json'));
  let context: ComponentMigrationTestContext;

  beforeEach(() => {
    context = setupComponentMigrationTest(runner, __dirname);
  });

  afterEach(() => {
    cleanupComponentMigrationTest(context);
  });

  it('counts tooltip usages without reporting other component migrations', async () => {
    await runner.runSchematic('migrate-tooltip', { project: 'app', scan: true }, context.tree);

    assert.ok(context.logs.includes('tooltip: 51 usages'));
    assert.ok(!context.logs.some((message) => message.startsWith('alert:')));
    assert.ok(!context.logs.some((message) => message.startsWith('button:')));
  });

  it('migrates deterministic tooltip attributes and imports', async () => {
    await runner.runSchematic('migrate-tooltip', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'mechanical-tooltip.component.ts');
  });

  it('marks representative tooltip style selectors', async () => {
    await runner.runSchematic('migrate-tooltip', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'mechanical-tooltip.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'mechanical-tooltip.component.scss');
    assert.match(context.tree.readContent('/.df-migration/tooltip/guide.md'), /### `tooltip\.style`/);
    assert.match(
      context.tree.readContent('/mechanical-tooltip.component.scss'),
      /TODO\(df-migration tooltip\.style\): \[human\]/
    );
    assert.ok(!context.tree.readContent('/mechanical-tooltip.component.scss').includes('uses .show'));
  });

  it('leaves unsupported tooltip patterns for AI or manual migration', async () => {
    await runner.runSchematic('migrate-tooltip', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'skipped-tooltip.component.ts');
  });

  it('adds tooltip imports to the declaring module for non-standalone components', async () => {
    await runner.runSchematic('migrate-tooltip', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'non-standalone-tooltip.component.html');
    expectTestCaseOutputFile(context.tree, __dirname, 'non-standalone-tooltip.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'non-standalone-tooltip.module.ts');
  });

  it('keeps legacy tooltip modules for second-pass verification', async () => {
    await runner.runSchematic('migrate-tooltip', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'legacy-module-tooltip.component.html');
    expectTestCaseOutputFile(context.tree, __dirname, 'legacy-module-tooltip.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'legacy-module-tooltip.module.ts');
  });

  it('leaves local component imports arrays for second-pass migration', async () => {
    await runner.runSchematic('migrate-tooltip', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'local-imports-array-tooltip.component.ts');
  });

  it('removes orphan tooltip i18n markers', async () => {
    await runner.runSchematic('migrate-tooltip', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'orphan-i18n-tooltip.component.ts');
  });

  it('removes dfTooltipTruncate and its import from standalone components', async () => {
    await runner.runSchematic('migrate-tooltip', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'truncate-standalone-tooltip.component.ts');
  });

  it('removes dfTooltipTruncate and its import from non-standalone component modules', async () => {
    await runner.runSchematic('migrate-tooltip', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'truncate-non-standalone-tooltip.component.html');
    expectTestCaseOutputFile(context.tree, __dirname, 'truncate-non-standalone-tooltip.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'truncate-non-standalone-tooltip.module.ts');
  });

  it('marks legacy tooltip config usage for human review', async () => {
    await runner.runSchematic('migrate-tooltip', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'config-tooltip.ts');
  });

  it('preserves static, bound, zero and single-sided delays on migrated tooltips', async () => {
    await runner.runSchematic('migrate-tooltip', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'open-close-delay-tooltip.component.ts');
  });

  it('migrates the legacy animation input to dfTooltipAnimated', async () => {
    await runner.runSchematic('migrate-tooltip', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'animation-tooltip.component.ts');
  });

  it('migrates dfTooltipTruncate to dfOverflowTooltip with its prefixed inputs', async () => {
    await runner.runSchematic('migrate-tooltip', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'overflow-tooltip.component.ts');
  });

  it('removes duplicated dfOverflowTooltip content when it matches the element content', async () => {
    await runner.runSchematic('migrate-tooltip', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'overflow-content-reused-tooltip.component.ts');
  });
});
