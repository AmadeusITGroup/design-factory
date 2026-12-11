import { SchematicTestRunner } from '@angular-devkit/schematics/testing';
import assert from 'node:assert';
import { afterEach, beforeEach, describe, it } from 'node:test';
import {
  cleanupComponentMigrationTest,
  ComponentMigrationTestContext,
  expectTestCaseOutputFile,
  setupComponentMigrationTest
} from '../shared/testing';

describe('migrate-accordion schematic', () => {
  const runner = new SchematicTestRunner('schematics', require.resolve('../../collection.json'));
  let context: ComponentMigrationTestContext;

  beforeEach(() => {
    context = setupComponentMigrationTest(runner, __dirname);
  });

  afterEach(() => {
    cleanupComponentMigrationTest(context);
  });

  it('counts accordion usages without reporting other component migrations', async () => {
    await runner.runSchematic('migrate-accordion', { project: 'app', scan: true }, context.tree);

    assert.ok(context.logs.includes('accordion: 11 usages'));
    assert.ok(!context.logs.some((message) => message.startsWith('alert:')));
    assert.ok(!context.logs.some((message) => message.startsWith('button:')));
    assert.ok(!context.logs.some((message) => message.startsWith('tooltip:')));
  });

  it('migrates canonical accordion markup and imports', async () => {
    await runner.runSchematic('migrate-accordion', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'canonical-accordion.component.ts');
  });

  it('marks representative accordion style selectors', async () => {
    await runner.runSchematic('migrate-accordion', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'canonical-accordion.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'canonical-accordion.component.scss');
    assert.match(context.tree.readContent('/.df-migration/accordion/guide.md'), /### `accordion\.style`/);
    assert.match(
      context.tree.readContent('/canonical-accordion.component.scss'),
      /TODO\(df-migration accordion\.style\): \[human\]/
    );
    assert.ok(!context.tree.readContent('/canonical-accordion.component.scss').includes('uses .collapsed'));
  });

  it('migrates legacy subtitle and number markup', async () => {
    await runner.runSchematic('migrate-accordion', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'subtitle-accordion.component.ts');
  });

  it('leaves unsupported accordion patterns for AI or manual migration', async () => {
    await runner.runSchematic('migrate-accordion', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'skipped-accordion.component.ts');
  });

  it('reports dynamic accordion bindings for second-pass review', async () => {
    await runner.runSchematic('migrate-accordion', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'dynamic-accordion.component.ts');
  });

  it('migrates event conflicts and reports non-canonical structures without migrating them', async () => {
    await runner.runSchematic('migrate-accordion', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'edge-accordion.component.ts');
  });

  it('marks legacy TypeScript accordion API imports for human review', async () => {
    await runner.runSchematic('migrate-accordion', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'programmatic-import-accordion.component.ts');
  });

  it('marks legacy accordion config usage for human review', async () => {
    await runner.runSchematic('migrate-accordion', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'config-accordion.ts');
  });

  it('leaves indirect component imports for second-pass migration', async () => {
    await runner.runSchematic('migrate-accordion', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'indirect-imports-accordion.component.ts');
  });

  it('adds accordion imports to the declaring module for non-standalone components', async () => {
    await runner.runSchematic('migrate-accordion', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'non-standalone-accordion.component.html');
    expectTestCaseOutputFile(context.tree, __dirname, 'non-standalone-accordion.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'non-standalone-accordion.module.ts');
  });
});
