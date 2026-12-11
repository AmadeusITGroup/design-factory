import { SchematicTestRunner } from '@angular-devkit/schematics/testing';
import assert from 'node:assert';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, it } from 'node:test';
import { getMigrationWorkspace } from './migration-workspace';
import { cleanupComponentMigrationTest, ComponentMigrationTestContext, setupComponentMigrationTest } from './testing';

describe('component migration workspace discovery', () => {
  const runner = new SchematicTestRunner('schematics', require.resolve('../../collection.json'));
  let context: ComponentMigrationTestContext;

  beforeEach(() => {
    context = setupComponentMigrationTest(runner, join(__dirname, '..'));
  });

  afterEach(() => {
    cleanupComponentMigrationTest(context);
  });

  it('prefers the build target while collecting styles from every Angular CLI target', async () => {
    context.tree.create('/apps/app/tsconfig.spec.json', '{}');
    context.tree.create('/apps/app/tsconfig.app.json', '{}');
    context.tree.create('/apps/app/tsconfig.production.json', '{}');
    context.tree.overwrite(
      '/angular.json',
      JSON.stringify({
        version: 1,
        projects: {
          app: {
            root: 'apps/app',
            sourceRoot: 'apps/app/src',
            architect: {
              test: {
                options: {
                  tsConfig: 'apps/app/tsconfig.spec.json',
                  styles: ['apps/app/src/test.scss']
                }
              },
              build: {
                options: {
                  tsConfig: 'apps/app/tsconfig.app.json',
                  styles: ['apps/app/src/styles.scss'],
                  stylePreprocessorOptions: { includePaths: ['libs/theme'] }
                },
                configurations: {
                  production: {
                    tsConfig: 'apps/app/tsconfig.production.json',
                    styles: [{ input: 'apps/app/src/production.css', inject: true }],
                    stylePreprocessorOptions: { includePaths: ['libs/production', 'libs/theme'] }
                  }
                }
              },
              theme: {
                options: {
                  styles: ['apps/app/src/theme.scss'],
                  stylePreprocessorOptions: { includePaths: ['libs/shared-theme'] }
                }
              }
            }
          }
        }
      })
    );

    const workspace = await getMigrationWorkspace(context.tree);

    assert.deepEqual(workspace.projects.get('app'), {
      name: 'app',
      sourceRoot: 'apps/app/src',
      sourceTsconfigPath: 'apps/app/tsconfig.app.json',
      tsconfigSelectionWarning: null,
      globalStylePaths: [
        'apps/app/src/test.scss',
        'apps/app/src/styles.scss',
        'apps/app/src/production.css',
        'apps/app/src/theme.scss'
      ],
      sassIncludePaths: ['libs/theme', 'libs/production', 'libs/shared-theme']
    });
  });

  it('uses the build target default configuration when it has no base TypeScript configuration', async () => {
    context.tree.create('/apps/app/tsconfig.development.json', '{}');
    context.tree.create('/apps/app/tsconfig.production.json', '{}');
    context.tree.overwrite(
      '/angular.json',
      JSON.stringify({
        version: 1,
        projects: {
          app: {
            root: 'apps/app',
            architect: {
              build: {
                defaultConfiguration: 'production',
                configurations: {
                  development: { tsConfig: 'apps/app/tsconfig.development.json' },
                  production: { tsConfig: 'apps/app/tsconfig.production.json' }
                }
              }
            }
          }
        }
      })
    );

    const workspace = await getMigrationWorkspace(context.tree);

    assert.equal(workspace.projects.get('app')?.sourceTsconfigPath, 'apps/app/tsconfig.production.json');
    assert.equal(workspace.projects.get('app')?.tsconfigSelectionWarning, null);
  });

  it('collects an explicit Nx project.json without depending on target names', async () => {
    context.tree.delete('/angular.json');
    context.tree.create('/nx.json', JSON.stringify({}));
    context.tree.create('/packages/library/tsconfig.lib.json', '{}');
    context.tree.create(
      '/packages/library/project.json',
      JSON.stringify({
        name: 'library',
        targets: {
          package: {
            options: {
              tsConfig: 'packages/library/tsconfig.lib.json',
              styles: [{ input: 'packages/styles.scss', inject: true }],
              stylePreprocessorOptions: { includePaths: ['packages/theme'] }
            }
          }
        }
      })
    );

    const workspace = await getMigrationWorkspace(context.tree);

    assert.deepEqual(workspace.projects.get('library'), {
      name: 'library',
      sourceRoot: 'packages/library/src',
      sourceTsconfigPath: 'packages/library/tsconfig.lib.json',
      tsconfigSelectionWarning: null,
      globalStylePaths: ['packages/styles.scss'],
      sassIncludePaths: ['packages/theme']
    });
  });

  it('ignores missing TypeScript configurations and warns about an ambiguous fallback', async () => {
    context.tree.delete('/angular.json');
    context.tree.create('/packages/library/tsconfig.first.json', '{}');
    context.tree.create('/packages/library/tsconfig.second.json', '{}');
    context.tree.create(
      '/packages/library/project.json',
      JSON.stringify({
        name: 'library',
        targets: {
          test: { options: { tsConfig: 'packages/library/tsconfig.missing.json' } },
          compile: {
            configurations: {
              first: { tsConfig: 'packages/library/tsconfig.first.json' },
              second: { tsConfig: 'packages/library/tsconfig.second.json' }
            }
          }
        }
      })
    );

    const workspace = await getMigrationWorkspace(context.tree);
    const project = workspace.projects.get('library');

    assert.equal(project?.sourceTsconfigPath, 'packages/library/tsconfig.first.json');
    assert.equal(
      project?.tsconfigSelectionWarning,
      'Project "library" has multiple valid TypeScript configurations and no base or default configuration; using "packages/library/tsconfig.first.json" from target "compile" configuration "first".'
    );
  });
});
