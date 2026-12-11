import { SchematicTestRunner } from '@angular-devkit/schematics/testing';
import { parseTemplate } from '@angular/compiler';
import assert from 'node:assert';
import { afterEach, beforeEach, describe, it } from 'node:test';
import {
  cleanupComponentMigrationTest,
  ComponentMigrationTestContext,
  expectSchematicIdempotent,
  expectTestCaseOutputFile,
  setupComponentMigrationTest
} from '../shared/testing';
import { buttongroupMigration } from './migration';

const BUTTONGROUP_TODO_CODES = [
  'buttongroup.review',
  'buttongroup.style',
  'buttongroup.requires-button-migration',
  'buttongroup.requires-dropdown-migration',
  'buttongroup.dynamic-class',
  'buttongroup.mixed-children',
  'buttongroup.unsupported-button-inputs',
  'buttongroup.unsupported-structure',
  'buttongroup.selection-pattern',
  'buttongroup.toolbar',
  'buttongroup.indirect-component-imports',
  'buttongroup.radio-mixed-form-binding',
  'buttongroup.radio-no-form-binding',
  'buttongroup.radio-dynamic-name',
  'buttongroup.radio-missing-label'
];

describe('migrate-buttongroup schematic', () => {
  const runner = new SchematicTestRunner('schematics', require.resolve('../../collection.json'));
  const migrationOrderWarning =
    'Button group migration expects child controls to be migrated first. Run migrate-button and migrate-dropdown before migrate-buttongroup for best results.';
  let context: ComponentMigrationTestContext;

  beforeEach(() => {
    context = setupComponentMigrationTest(runner, __dirname);
  });

  afterEach(() => {
    cleanupComponentMigrationTest(context);
  });

  it('counts legacy button group usages without reporting other component migrations', async () => {
    await runner.runSchematic('migrate-buttongroup', { project: 'app', scan: true }, context.tree);

    assert.ok(context.logs.includes('buttongroup: 35 usages'));
    assert.ok(!context.logs.some((message) => message.startsWith('button:')));
    assert.ok(!context.logs.some((message) => message.startsWith('dropdown:')));
    assert.ok(!context.logs.includes(migrationOrderWarning));
  });

  it('migrates button group patterns and reports unsupported cases', async () => {
    await runner.runSchematic('migrate-buttongroup', { project: 'app' }, context.tree);

    assert.ok(context.logs.includes(migrationOrderWarning));
    expectTestCaseOutputFile(context.tree, __dirname, 'mechanical-buttongroup.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'mechanical-buttongroup.component.scss');
    expectTestCaseOutputFile(context.tree, __dirname, 'skipped-buttongroup.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'workflow-buttongroup.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'non-standalone-buttongroup.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'non-standalone-buttongroup.module.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'indirect-imports-buttongroup.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'radio-buttongroup.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'radio-buttongroup-controlflow.component.ts');

    const mechanicalOutput = context.tree.readContent('/mechanical-buttongroup.component.ts');
    assert.doesNotMatch(mechanicalOutput, /<df-button-group\b[^>]*\srole="group"/);
    assert.ok(mechanicalOutput.includes('<df-button-group [attr.role]="groupRole"'));
    assert.ok(
      mechanicalOutput.includes(
        '<df-button-group role="toolbar" aria-label="Mixed appearance actions" appearance="solid">'
      )
    );

    assert.match(context.tree.readContent('/.df-migration/buttongroup/guide.md'), /### `buttongroup\.style`/);
    assert.match(
      context.tree.readContent('/mechanical-buttongroup.component.scss'),
      /TODO\(df-migration buttongroup\.style\): \[human\]/
    );

    const output = [
      '/mechanical-buttongroup.component.ts',
      '/mechanical-buttongroup.component.scss',
      '/skipped-buttongroup.component.ts',
      '/indirect-imports-buttongroup.component.ts',
      '/radio-buttongroup.component.ts'
    ]
      .map((filePath) => context.tree.readContent(filePath))
      .join('\n');

    for (const code of BUTTONGROUP_TODO_CODES) {
      assert.ok(output.includes(`TODO(df-migration ${code})`), code);
    }
  });

  it('cleans resolved button TODOs in the recommended migration order', async () => {
    const filePath = '/workflow-buttongroup.component.ts';
    await runner.runSchematic('migrate-button', { project: 'app' }, context.tree);
    await runner.runSchematic('migrate-dropdown', { project: 'app' }, context.tree);
    await runner.runSchematic('migrate-buttongroup', { project: 'app' }, context.tree);

    const output = context.tree.readContent(filePath);
    assert.ok(output.includes('<df-button-group'));
    assert.ok(output.includes('<df-dropdown'));
    assert.ok(!output.includes('TODO(df-migration button.dropdown-pattern)'));
  });

  it('does not duplicate TODOs when run repeatedly', async () => {
    await expectSchematicIdempotent(runner, 'migrate-buttongroup', context);
  });

  it('removes any role attribute (static or bound, whatever its value) from the migrated df-radio-button-group', () => {
    const template = `
      <div class="btn-group" role="group" [attr.role]="dynamicRole" aria-label="Preference">
        <input class="btn-check" type="radio" [(ngModel)]="preference" value="left" />
        <label class="btn btn-outline-primary">Left</label>

        <input class="btn-check" type="radio" [(ngModel)]="preference" value="right" />
        <label class="btn btn-outline-primary">Right</label>
      </div>
    `;

    const result = buttongroupMigration.migrateTemplate!(template);

    assert.match(result.content, /<df-radio-button-group\s[^>]*aria-label="Preference"/);
    assert.doesNotMatch(result.content, /role/);
    const parsed = parseTemplate(result.content, 'buttongroup.html', { preserveWhitespaces: true });
    assert.deepEqual(parsed.errors ?? [], [], result.content);
  });
});
