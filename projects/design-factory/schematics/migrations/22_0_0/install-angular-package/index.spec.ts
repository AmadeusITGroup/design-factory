import { HostTree } from '@angular-devkit/schematics';
import { SchematicTestRunner, UnitTestTree } from '@angular-devkit/schematics/testing';
import assert from 'node:assert';
import { beforeEach, describe, it } from 'node:test';
import { join } from 'node:path';
import { readFileSync } from 'node:fs';

describe('Install Angular package migration', () => {
  let runner: SchematicTestRunner;

  function createTree(): UnitTestTree {
    const tree = new UnitTestTree(new HostTree());
    tree.create(
      '/package.json',
      JSON.stringify({
        name: 'quickstart',
        version: '1.0.0',
        dependencies: {
          '@design-factory/design-factory': '^22.0.0'
        }
      })
    );
    return tree;
  }

  beforeEach(() => {
    runner = new SchematicTestRunner('test', require.resolve('../../migration.json'));
  });

  it('adds @design-factory/angular and schedules package install', async () => {
    const tree = createTree();

    await runner.runSchematic('install-angular-package', {}, tree);

    const pkg = JSON.parse(tree.readContent('/package.json'));
    assert.equal(
      pkg.dependencies['@design-factory/angular'],
      readFileSync(join(import.meta.dirname, '../../../../package.json'), 'utf-8').match(/"version": "([^"]+)"/)?.[1]
    );
    assert.equal(runner.tasks.length, 2);
    assert.equal(runner.tasks[0].name, 'node-package');
    assert.equal(runner.tasks[1].name, 'run-schematic');
  });

  it('does not add @design-factory/angular again when it already exists', async () => {
    const tree = createTree();
    tree.overwrite(
      '/package.json',
      JSON.stringify({
        name: 'quickstart',
        version: '1.0.0',
        dependencies: {
          '@design-factory/design-factory': '^22.0.0'
        },
        devDependencies: {
          '@design-factory/angular': '^22.0.0'
        }
      })
    );

    await runner.runSchematic('install-angular-package', {}, tree);

    const pkg = JSON.parse(tree.readContent('/package.json'));
    assert.equal(pkg.dependencies['@design-factory/angular'], undefined);
    assert.equal(pkg.devDependencies['@design-factory/angular'], '^22.0.0');
    assert.equal(runner.tasks.length, 1);
    assert.equal(runner.tasks[0].name, 'run-schematic');
  });
});
