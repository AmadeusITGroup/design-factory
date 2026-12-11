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
    assert.strictEqual(dependencies['ag-grid-angular'], undefined); // optional peer dependency, should not be added automatically
    assert.ok(dependencies['@ng-bootstrap/ng-bootstrap']);
    assert.ok(dependencies['@design-factory/styles']);
  });

  it(`should include the DF styles in scss`, async () => {
    const applicationTree = await runApplicationSchematic(workspace);
    await runNgAddSchematic(applicationTree);
    const stylesContent = applicationTree.readContent('/projects/app/src/styles.scss');
    assert.equal(stylesContent.includes(`@use '@design-factory/styles/bundle';`), true);
  });

  it(`should include the DF styles in css`, async () => {
    const applicationTree = await runApplicationSchematic(workspace, 'css');
    await runNgAddSchematic(applicationTree);
    const stylesContent = applicationTree.readContent('/projects/app/src/styles.css');
    assert.equal(stylesContent.includes(`@import '@design-factory/styles/bundle';`), true);
  });
});
