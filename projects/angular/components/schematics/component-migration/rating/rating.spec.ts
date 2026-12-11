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

describe('migrate-rating schematic', () => {
  const runner = new SchematicTestRunner('schematics', require.resolve('../../collection.json'));
  let context: ComponentMigrationTestContext;

  beforeEach(() => {
    context = setupComponentMigrationTest(runner, __dirname);
  });

  afterEach(() => {
    cleanupComponentMigrationTest(context);
  });

  it('counts rating usages without reporting other component migrations', async () => {
    await runner.runSchematic('migrate-rating', { project: 'app', scan: true }, context.tree);

    assert.ok(context.logs.includes('rating: 9 usages'));
    assert.ok(!context.logs.some((message) => message.startsWith('alert:')));
  });

  it('migrates selectors, bindings, outputs, defaults, and standalone imports', async () => {
    await runner.runSchematic('migrate-rating', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'mechanical-rating.component.ts');
  });

  it('marks custom star and compact templates for AI-assisted migration', async () => {
    await runner.runSchematic('migrate-rating', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'custom-template-rating.component.ts');
  });

  it('migrates direct NgbRating type references and marks incompatible API usage', async () => {
    await runner.runSchematic('migrate-rating', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'programmatic-rating.component.ts');
  });

  it('migrates programmatic NgbRating references without a rating template', async () => {
    await runner.runSchematic('migrate-rating', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'programmatic-only-rating.component.ts');
  });

  it('marks NgbRatingConfig for human review', async () => {
    await runner.runSchematic('migrate-rating', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'config-rating.ts');
  });

  it('marks representative rating style selectors for human review', async () => {
    await runner.runSchematic('migrate-rating', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'mechanical-rating.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'mechanical-rating.component.scss');
    assert.match(context.tree.readContent('/.df-migration/rating/guide.md'), /### `rating\.style`/);
  });

  it('adds DfRating to the declaring module for a non-standalone component', async () => {
    await runner.runSchematic('migrate-rating', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'non-standalone-rating.component.html');
    expectTestCaseOutputFile(context.tree, __dirname, 'non-standalone-rating.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'non-standalone-rating.module.ts');
  });

  it('keeps the AI handoff limited to five rating TODO codes', async () => {
    await runner.runSchematic('migrate-rating', { project: 'app' }, context.tree);

    const guide = context.tree.readContent('/.df-migration/rating/guide.md');
    assert.deepEqual(
      [...guide.matchAll(/^### `(rating\.[^`]+)`/gm)].map((match) => match[1]),
      ['rating.review', 'rating.custom-template', 'rating.programmatic-api', 'rating.config', 'rating.style']
    );
  });

  it('is idempotent', async () => {
    await expectSchematicIdempotent(runner, 'migrate-rating', context);
  });
});
