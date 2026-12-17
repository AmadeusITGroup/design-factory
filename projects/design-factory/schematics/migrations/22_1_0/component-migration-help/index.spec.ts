import { HostTree } from '@angular-devkit/schematics';
import { SchematicTestRunner, UnitTestTree } from '@angular-devkit/schematics/testing';
import assert from 'node:assert';
import { describe, it } from 'node:test';
import { componentMigrationSchematics } from './migrations';

describe('22.1 component migration help migration', () => {
  it('prints the component migration help message', async () => {
    const runner = new SchematicTestRunner('test', require.resolve('../../migration.json'));
    const logs: string[] = [];
    runner.logger.subscribe((entry) => logs.push(entry.message));

    await runner.runSchematic('component-migration-help-22-1', {}, new UnitTestTree(new HostTree()));

    assert.ok(logs.includes('Design Factory v22.1 component migrations'));
    assert.ok(logs.includes('  https://design-factory.amadeus.net/get-started/migrate/angular'));
  });

  it('only references migrate schematics registered in @design-factory/angular', () => {
    const collection = require('../../../../../angular/components/schematics/collection.json');
    const registeredMigrations = new Set(
      Object.keys(collection.schematics).filter((name) => name.startsWith('migrate-'))
    );

    for (const migration of componentMigrationSchematics) {
      assert.ok(registeredMigrations.has(migration), migration);
    }
  });
});
