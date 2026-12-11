import { SchematicTestRunner, UnitTestTree } from '@angular-devkit/schematics/testing';
import { Schema } from './schema';
import { describe, it, beforeEach } from 'node:test';
import assert from 'node:assert';

describe('ng add design factory', () => {
  const schematicRunner = new SchematicTestRunner('schematics', require.resolve('../collection.json'));

  const defaultOptions: Schema = {
    project: 'app'
  };

  let workspace: UnitTestTree;

  function runApplicationSchematic(workspace: UnitTestTree, style: 'scss' | 'css' = 'scss'): Promise<UnitTestTree> {
    return schematicRunner.runExternalSchematic(
      '@schematics/angular',
      'application',
      { name: 'app', style },
      workspace
    );
  }

  function runNgAddSchematic(applicationTree: UnitTestTree, options: Schema = defaultOptions): Promise<UnitTestTree> {
    return schematicRunner.runSchematic('ng-add', options, applicationTree);
  }

  beforeEach(async () => {
    workspace = await schematicRunner.runExternalSchematic('@schematics/angular', 'workspace', {
      name: 'workspace',
      newProjectRoot: 'projects',
      version: '16.1.4'
    });
  });

  it(`should add dependencies to 'package.json'`, async () => {
    const applicationTree = await runApplicationSchematic(workspace);
    await runNgAddSchematic(applicationTree);
    const { dependencies } = JSON.parse(applicationTree.readContent('/package.json'));
    assert.ok(dependencies['@angular/localize']);
    assert.ok(dependencies['@design-factory/styles']);
  });

  it(`should include the DF styles in scss`, async () => {
    const applicationTree = await runApplicationSchematic(workspace);
    await runNgAddSchematic(applicationTree);
    const stylesContent = applicationTree.readContent('/projects/app/src/styles.scss');
    assert.equal(stylesContent.includes(`@use '@design-factory/styles/bundle';`), true);
  });

  it('schedules the local AI-rules schematic', async () => {
    const applicationTree = await runApplicationSchematic(workspace);
    await runNgAddSchematic(applicationTree);

    const schematicTasks = schematicRunner.tasks.filter((task) => task.name === 'run-schematic');
    assert.equal(schematicTasks.length, 1);
  });

  it(`should include the DF styles in css`, async () => {
    const applicationTree = await runApplicationSchematic(workspace, 'css');
    await runNgAddSchematic(applicationTree);
    const stylesContent = applicationTree.readContent('/projects/app/src/styles.css');
    assert.equal(stylesContent.includes(`@import '@design-factory/styles/bundle';`), true);
  });

  it('should reject an unknown project', async () => {
    const applicationTree = await runApplicationSchematic(workspace);

    await assert.rejects(
      runNgAddSchematic(applicationTree, { project: 'missing' }),
      /Project "missing" does not exist\./
    );
  });

  it('should reject a non-application project', async () => {
    const libraryTree = await schematicRunner.runExternalSchematic(
      '@schematics/angular',
      'library',
      { name: 'lib' },
      workspace
    );

    await assert.rejects(
      runNgAddSchematic(libraryTree, { project: 'lib' }),
      /Requires a project type of "application"\./
    );
  });

  it('should warn when the application has no global stylesheet', async () => {
    const applicationTree = await runApplicationSchematic(workspace);
    applicationTree.delete('/projects/app/src/styles.scss');
    const logs: string[] = [];
    const subscription = schematicRunner.logger.subscribe((entry) => logs.push(entry.message));

    try {
      await runNgAddSchematic(applicationTree);
    } finally {
      subscription.unsubscribe();
    }

    assert.ok(
      logs.includes(
        'Could not find styles.scss or styles.css in the project source root. Please make sure to import Design Factory styles manually.'
      )
    );
  });
});
