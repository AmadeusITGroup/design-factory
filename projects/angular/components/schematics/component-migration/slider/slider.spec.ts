import { SchematicTestRunner, UnitTestTree } from '@angular-devkit/schematics/testing';
import assert from 'node:assert';
import { afterEach, beforeEach, describe, it } from 'node:test';
import {
  cleanupComponentMigrationTest,
  ComponentMigrationTestContext,
  expectSchematicIdempotent,
  setupComponentMigrationTest
} from '../shared/testing';

// The fixtures hold 4 ngx-slider elements (2 inline, 2 external including a self-closing one) and 3 AgnosUI sliders
// (2 inline, 1 external). The df-slider element and the ng-template[auSliderHandle] slot are not usages.
const sliderScanReport = 'slider: 4 ngx-slider and 3 AgnosUI slider usages';

function getTreeSnapshot(tree: UnitTestTree): Map<string, string> {
  return new Map(tree.files.map((path) => [path, tree.readContent(path)]));
}

describe('migrate-slider schematic', () => {
  const runner = new SchematicTestRunner('schematics', require.resolve('../../collection.json'));
  let context: ComponentMigrationTestContext;

  beforeEach(() => {
    context = setupComponentMigrationTest(runner, __dirname);
  });

  afterEach(() => {
    cleanupComponentMigrationTest(context);
  });

  it('counts ngx-slider and AgnosUI slider usages in inline and external templates', async () => {
    await runner.runSchematic('migrate-slider', { project: 'app', scan: true }, context.tree);

    assert.ok(context.logs.includes(sliderScanReport));
  });

  it('is part of the component migration scan', async () => {
    await runner.runSchematic('component-migration', { project: 'app' }, context.tree);

    assert.ok(context.logs.includes('slider: 7 usages'));
  });

  it('reports the same counts for every project when projects share source files', async () => {
    const project = {
      root: '',
      sourceRoot: 'src',
      architect: { build: { options: { tsConfig: './tsconfig.app.json' } } }
    };
    context.tree.overwrite('/angular.json', JSON.stringify({ version: 1, projects: { app: project, admin: project } }));

    await runner.runSchematic('migrate-slider', { all: true, scan: true }, context.tree);

    assert.ok(context.logs.includes(sliderScanReport));
  });

  it('writes nothing when only scanning', async () => {
    const before = getTreeSnapshot(context.tree);

    await runner.runSchematic('migrate-slider', { project: 'app', scan: true }, context.tree);

    assert.deepEqual(getTreeSnapshot(context.tree), before);
  });

  it('writes only the AI handoff and leaves templates, sources, and stylesheets unchanged', async () => {
    const before = getTreeSnapshot(context.tree);

    await runner.runSchematic('migrate-slider', { project: 'app' }, context.tree);

    for (const [path, content] of before) {
      assert.equal(context.tree.readContent(path), content, path);
    }
    assert.deepEqual(context.tree.files.filter((path) => !before.has(path)).sort(), [
      '/.df-migration/prompt.md',
      '/.df-migration/slider/guide.md'
    ]);
    assert.match(context.tree.readContent('/.df-migration/slider/guide.md'), /^# Slider migration guide/);
  });

  it('hands off a guide with one part per legacy slider', async () => {
    await runner.runSchematic('migrate-slider', { project: 'app' }, context.tree);

    const guide = context.tree.readContent('/.df-migration/slider/guide.md');
    assert.match(guide, /^## Part 1: ngx-slider$/m);
    assert.match(guide, /^## Part 2: AgnosUI slider$/m);
  });

  it('is idempotent', async () => {
    await expectSchematicIdempotent(runner, 'migrate-slider', context);
  });
});
