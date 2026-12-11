import { SchematicTestRunner } from '@angular-devkit/schematics/testing';
import assert from 'node:assert';
import { afterEach, beforeEach, describe, it } from 'node:test';
import {
  cleanupComponentMigrationTest,
  ComponentMigrationTestContext,
  expectTestCaseOutputFile,
  setupComponentMigrationTest
} from '../shared/testing';

describe('migrate-alert schematic', () => {
  const runner = new SchematicTestRunner('schematics', require.resolve('../../collection.json'));
  let context: ComponentMigrationTestContext;

  beforeEach(() => {
    context = setupComponentMigrationTest(runner, __dirname);
  });

  afterEach(() => {
    cleanupComponentMigrationTest(context);
  });

  it('counts alert usages without reporting other component migrations', async () => {
    await runner.runSchematic('migrate-alert', { project: 'app', scan: true }, context.tree);

    assert.ok(context.logs.includes('alert: 31 usages'));
    assert.ok(!context.logs.some((message) => message.startsWith('button:')));
  });

  it('uses the only migratable project when project is omitted', async () => {
    await runner.runSchematic('migrate-alert', { scan: true }, context.tree);

    assert.ok(context.logs.includes('alert: 31 usages'));
    assert.ok(!context.logs.some((message) => message.startsWith('button:')));
  });

  it('scans all migratable projects without double-counting shared source files', async () => {
    context.tree.overwrite(
      '/angular.json',
      JSON.stringify({
        version: 1,
        projects: {
          app: {
            root: '',
            sourceRoot: 'src',
            architect: {
              build: {
                options: {
                  tsConfig: './tsconfig.app.json'
                }
              }
            }
          },
          admin: {
            root: '',
            sourceRoot: 'src',
            architect: {
              build: {
                options: {
                  tsConfig: './tsconfig.app.json'
                }
              }
            }
          }
        }
      })
    );

    await runner.runSchematic('migrate-alert', { all: true, scan: true }, context.tree);

    assert.ok(context.logs.includes('alert: 31 usages'));
    assert.ok(!context.logs.includes('alert: 62 usages'));
  });

  it('renames alerts, removes alert icon directives, and updates alert imports', async () => {
    await runner.runSchematic('migrate-alert', { project: 'app' }, context.tree);

    assert.ok(!context.logs.some((message) => message.startsWith('Migrated files: ')));
    expectTestCaseOutputFile(context.tree, __dirname, 'mechanical-alert.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'external-alert.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'module-alert.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'control-flow-alert.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'indirect-imports-alert.component.ts');
  });

  it('preserves legacy dismissible behavior with the new opt-in default', async () => {
    await runner.runSchematic('migrate-alert', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'mechanical-alert.component.ts');
  });

  it('marks representative alert style selectors for review', async () => {
    await runner.runSchematic('migrate-alert', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'mechanical-alert.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'mechanical-alert.component.scss');
    assert.match(context.tree.readContent('/.df-migration/alert/guide.md'), /### `alert\.style`/);
    assert.match(
      context.tree.readContent('/mechanical-alert.component.scss'),
      /TODO\(df-migration alert\.style\): \[human\]/
    );
    assert.ok(!context.tree.readContent('/mechanical-alert.component.scss').includes('uses .btn-close'));
  });

  it('adds TODOs for leftover legacy alert module imports', async () => {
    await runner.runSchematic('migrate-alert', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'legacy-module-import-alert.module.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'broad-ngb-module-alert.module.ts');
  });

  it('adds alert imports to the declaring module for non-standalone components', async () => {
    await runner.runSchematic('migrate-alert', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'non-standalone-external-alert.component.html');
    expectTestCaseOutputFile(context.tree, __dirname, 'non-standalone-external-alert.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'non-standalone-external-alert.module.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'non-standalone-existing-df-alert.component.html');
    expectTestCaseOutputFile(context.tree, __dirname, 'non-standalone-existing-df-alert.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'non-standalone-existing-df-alert.module.ts');
  });

  it('reports dynamic alert classes without migrating them', async () => {
    await runner.runSchematic('migrate-alert', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'dynamic-alert.component.ts');
  });

  it('reports legacy collapsible alert patterns without migrating them', async () => {
    await runner.runSchematic('migrate-alert', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'collapsible-alert.component.ts');
  });

  it('reports programmatic close usages without migrating them', async () => {
    await runner.runSchematic('migrate-alert', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'programmatic-close-alert.component.ts');
  });

  it('migrates programmatic NgbAlert references without an alert template', async () => {
    await runner.runSchematic('migrate-alert', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'programmatic-only-alert.component.ts');
  });

  it('marks legacy alert config usage for human review', async () => {
    await runner.runSchematic('migrate-alert', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'config-alert.ts');
  });
});
