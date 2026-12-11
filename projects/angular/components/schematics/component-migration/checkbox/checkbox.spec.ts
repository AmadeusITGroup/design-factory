import { parseTemplate } from '@angular/compiler';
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
import { checkboxMigration } from './migration';

const OUTPUT_FILES = [
  'basic-checkbox.component.ts',
  'ng-model-checkbox.component.ts',
  'forms-checkbox.component.ts',
  'event-checkbox.component.ts',
  'grouped-checkbox.component.ts',
  'reef-checkbox.component.ts',
  'skipped-checkbox.component.ts',
  'non-standalone-checkbox.component.ts',
  'non-standalone-checkbox.module.ts',
  'deferred-checkbox.component.ts'
];

const CHECKBOX_TODO_CODES = [
  'checkbox.review',
  'checkbox.unsupported-structure',
  'checkbox.unsupported-reason',
  'checkbox.select-all',
  'checkbox.dynamic-class',
  'checkbox.style',
  'checkbox.indirect-component-imports'
];

const REVIEW_TODO =
  /TODO\(df-migration checkbox\.review\): This checkbox was migrated automatically\. Verify checked state, form integration, behavior, visual appearance, and accessible name\./;

describe('migrate-checkbox schematic', () => {
  const runner = new SchematicTestRunner('schematics', require.resolve('../../collection.json'));
  let context: ComponentMigrationTestContext;

  beforeEach(() => {
    context = setupComponentMigrationTest(runner, __dirname);
  });

  afterEach(() => {
    cleanupComponentMigrationTest(context);
  });

  async function migrate() {
    await runner.runSchematic('migrate-checkbox', { project: 'app' }, context.tree);

    for (const outputFile of OUTPUT_FILES) {
      expectTestCaseOutputFile(context.tree, __dirname, outputFile);
    }
  }

  it('counts legacy checkbox and checkbox-button usages without reporting other migrations', async () => {
    await runner.runSchematic('migrate-checkbox', { project: 'app', scan: true }, context.tree);

    assert.ok(context.logs.includes('checkbox: 41 usages'));
    assert.ok(!context.logs.some((message) => message.startsWith('button:')));
  });

  it('migrates basic checkbox state, i18n, wrapper classes, and styles', async () => {
    await migrate();

    const output = context.tree.readContent('/basic-checkbox.component.ts');
    assert.match(output, /DfCheckbox/);
    assert.match(output, /DfFormField/);
    assert.match(output, REVIEW_TODO);
    assert.match(
      output,
      /<df-form-field \*ngIf="showUpdates"\s+data-testid="updates-checkbox"\s+\[attr\.aria-describedby\]="updatesDescription" class="mt-3 custom-checkbox-layout">/
    );
    assert.match(
      output,
      /<df-checkbox id="updates" aria-label="Receive updates" \[checked\]="updates" i18n-aria-label="@@checkbox\.updates\.ariaLabel" i18n="@@checkbox\.updates">/
    );
    assert.match(output, /<df-checkbox id="state-control" \[checked\]="dynamicChecked">/);
    assert.doesNotMatch(output, /id="state-control" checked \[checked\]/);
    assert.match(output, /<df-checkbox id="bare-i18n" i18n>/);
    assert.match(output, /<df-checkbox id="described-i18n" i18n="checkbox\|Description@@checkbox\.described">/);
    assert.match(output, /TODO\(df-migration checkbox\.style\): \[human\]/);
  });

  it('maps one-way and two-way ngModel state', async () => {
    await migrate();

    const output = context.tree.readContent('/ng-model-checkbox.component.ts');
    assert.match(
      output,
      /<df-checkbox id="terms" \[checked\]="acceptedTerms" \(checkedChange\)="acceptedTerms = \$event">/
    );
    assert.match(output, /<df-checkbox id="newsletter" \[checked\]="newsletterOptIn">/);
  });

  it('forwards Reactive Forms and Signal Forms bindings', async () => {
    await migrate();

    const output = context.tree.readContent('/forms-checkbox.component.ts');
    assert.match(output, /<df-checkbox id="form-control" \[formControl\]="termsControl">/);
    assert.match(output, /<df-checkbox id="form-field" \[formField\]="termsField">/);
  });

  it('maps native boolean change events to checkedChange', async () => {
    await migrate();

    const output = context.tree.readContent('/event-checkbox.component.ts');
    assert.match(output, /<df-checkbox \[id\]="notificationId" \(checkedChange\)="setNotifications\(\$event\)">/);
  });

  it('migrates fieldset and checkbox-button groups', async () => {
    await migrate();

    const output = context.tree.readContent('/grouped-checkbox.component.ts');
    assert.match(
      output,
      /import \{ DfCheckboxButton, DfCheckboxButtonGroup \} from '@design-factory\/angular\/buttongroup\/checkbox';/
    );
    assert.match(output, /DfCheckboxGroup/);
    assert.match(output, /DfFormField, DfLabel/);
    assert.match(output, REVIEW_TODO);
    assert.match(
      output,
      /<df-checkbox id="email" formControlName="email" i18n="@@checkbox\.email">Email<\/df-checkbox>/
    );
    assert.match(output, /<df-form-field \*ngIf="showChannels">/);
    assert.match(
      output,
      /<df-checkbox-button-group aria-label="Content types"\s+role="group"\s+\*ngIf="showContentTypes"\s+data-testid="content-types" class="custom-checkbox-buttons" appearance="outline" spaced size="sm">/
    );
    assert.match(
      output,
      /<df-checkbox-button id="images" formControlName="images" i18n="@@checkbox\.images">Images<\/df-checkbox-button>/
    );
  });

  it('adds ordinary and checkbox-button imports to a declaring NgModule', async () => {
    await migrate();

    const componentOutput = context.tree.readContent('/non-standalone-checkbox.component.ts');
    const moduleOutput = context.tree.readContent('/non-standalone-checkbox.module.ts');
    assert.doesNotMatch(componentOutput, /imports:/);
    assert.match(moduleOutput, /import \{ DfCheckbox \} from '@design-factory\/angular\/checkbox';/);
    assert.match(
      moduleOutput,
      /import \{ DfCheckboxButton, DfCheckboxButtonGroup \} from '@design-factory\/angular\/buttongroup\/checkbox';/
    );
    assert.match(
      moduleOutput,
      /imports: \[ReactiveFormsModule, DfCheckbox, DfCheckboxButton, DfCheckboxButtonGroup, DfFormField\]/
    );
  });

  it('migrates Reef prefix IDs, interpolation, and compatible form bindings', async () => {
    await migrate();

    const output = context.tree.readContent('/reef-checkbox.component.ts');
    assert.match(output, /import \{ Component, signal, inject \} from '@angular\/core';/);
    assert.match(output, /import \{ PrefixConfigService \} from '@reef\/core';/);
    assert.match(output, /protected readonly prefixConfigService = inject\(PrefixConfigService\);/);
    assert.match(
      output,
      /<df-checkbox \[checked\]="activateTkOk\(\)" \[id\]="prefixConfigService\.prefixId\('activate-tk-ok'\)"/
    );
    assert.match(
      output,
      /<df-checkbox \[formControlName\]="payment" \[id\]="prefixConfigService\.prefixId\('payment-type-filter-' \+ payment\)"/
    );
    assert.match(output, /<df-checkbox \[id\]="'office-' \+ notificationIndex" \[checked\]="officeSelected">/);
    assert.match(output, /<df-checkbox \[id\]="prefixConfigService\.prefixId\('prefixed-control'\)">/);
    assert.match(output, /prefixConfigService\.prefixId\('notification-' \+ notificationIndex\)/);
    assert.match(output, /prefixConfigService\.prefixId\(boundNotificationId\)/);
    assert.doesNotMatch(output, /prefixId=|prefixFor=/);
  });

  it('keeps unsafe structures for human review while supporting independent template control flow', async () => {
    await migrate();

    const output = context.tree.readContent('/deferred-checkbox.component.ts');
    assert.match(output, /@if \(showConditional\) \{[\s\S]*?<df-checkbox id="conditional" \[checked\]="conditional">/);
    assert.match(output, /@for \(option of options; track option\.id\) \{[\s\S]*?<df-checkbox \[id\]="option\.id"/);
    assert.match(
      output,
      /<ul class="field-list">[\s\S]*?TODO\(df-migration checkbox\.review\):[\s\S]*?<li>\s*<df-form-field>\s*<df-checkbox \[id\]="column\.id" \[checked\]="column\.selected">\{\{ column\.label \}\}<\/df-checkbox>\s*<\/df-form-field>\s*<\/li>/
    );
    assert.doesNotMatch(
      output,
      /<ul class="field-list">[\s\S]*?TODO\(df-migration checkbox\.unsupported-structure\):[\s\S]*?\[id\]="column\.id"/
    );
    assert.match(output, /<ng-template #checkboxTemplate>[\s\S]*?<df-checkbox id="template"/);
    assert.match(output, /<df-checkbox id="rich-label">Rich <strong>projected<\/strong> label<\/df-checkbox>/);
    assert.match(
      output,
      /TODO\(df-migration checkbox\.unsupported-structure\): \[human\][\s\S]*?id="native-event" \(change\)="recordNativeEvent\(\$event\)"/
    );
    assert.match(
      output,
      /TODO\(df-migration checkbox\.unsupported-structure\): \[human\][\s\S]*?prefixId="input-prefix"/
    );
    assert.match(output, /TODO\(df-migration checkbox\.indirect-component-imports\):[\s\S]*?imports: INDIRECT_IMPORTS/);
  });

  it('migrates a form-check with a non-interactive extra sibling and preserves that sibling, but leaves an interactive one', async () => {
    await migrate();

    const output = context.tree.readContent('/skipped-checkbox.component.ts');
    // Non-interactive tooltip/icon sibling: the checkbox migrates and the sibling is preserved in place.
    assert.match(
      output,
      /<df-form-field class="with-tooltip">\s*<df-checkbox id="tooltip-terms" \[checked\]="tooltipTerms">Terms with info<\/df-checkbox>\s*<span class="fa fa-info-circle ms-1" \[title\]="tooltipHint"><\/span>\s*<\/df-form-field>/
    );
    // Interactive sibling (a <button>) blocks migration and the legacy markup is kept for review.
    assert.match(
      output,
      /TODO\(df-migration checkbox\.unsupported-structure\): \[human\][\s\S]*?id="interactive-sibling"[\s\S]*?<button type="button" \(click\)="openTerms\(\)">Details<\/button>/
    );
  });

  it('keeps all checkbox TODO codes covered by fixture output', async () => {
    await migrate();

    const output = OUTPUT_FILES.map((filePath) => context.tree.readContent(`/${filePath}`)).join('\n');
    for (const code of CHECKBOX_TODO_CODES) {
      assert.match(output, new RegExp(`TODO\\(df-migration ${code.replace('.', '\\.')}\\)`));
    }
  });

  it('generates parseable Reef prefix bindings from quoted expressions', () => {
    const result = checkboxMigration.migrateTemplate!(`
      <div class="form-check">
        <input class="form-check-input" type="checkbox" [prefixId]="'quoted-' + &quot;id&quot;" />
        <label class="form-check-label" [prefixFor]="'quoted-' + &quot;id&quot;">Quoted prefix</label>
      </div>
    `);
    const parsed = parseTemplate(result.content, 'migrated-checkbox.html');

    assert.equal(parsed.errors, null);
    assert.match(result.content, /\[id\]="prefixConfigService\.prefixId\('quoted-' \+ &quot;id&quot;\)"/);
  });

  it('leaves unsupported structures for human review', async () => {
    await migrate();

    const output = context.tree.readContent('/skipped-checkbox.component.ts');
    assert.match(
      output,
      /TODO\(df-migration checkbox\.unsupported-structure\): \[human\][\s\S]*?name="registeredTerms"/
    );
    assert.match(output, /TODO\(df-migration checkbox\.unsupported-structure\): \[human\][\s\S]*?\[ngModelOptions\]/);
    assert.match(
      output,
      /TODO\(df-migration checkbox\.unsupported-structure\): \[human\][\s\S]*?id="reactive-state-conflict"/
    );
    assert.doesNotMatch(output, /<df-checkbox[^>]*reactive-state-conflict/);
    assert.match(output, /TODO\(df-migration checkbox\.unsupported-structure\): \[human\][\s\S]*?\[attr\.id\]/);
    assert.match(output, /TODO\(df-migration checkbox\.select-all\): \[human\][\s\S]*?id="select-all"/);
    assert.match(output, /TODO\(df-migration checkbox\.dynamic-class\): \[human\][\s\S]*?id="dynamic-layout"/);
    assert.match(output, /<df-checkbox id="resolved-todo">Resolved TODO<\/df-checkbox>/);
    assert.doesNotMatch(
      output,
      /TODO\(df-migration checkbox\.unsupported-structure\):[^\n]*\n\s*<df-form-field>\s*<df-checkbox id="resolved-todo"/
    );
    assert.match(output, /TODO\(df-migration checkbox\.unsupported-structure\): \[human\][\s\S]*?id="archive"/);
    assert.doesNotMatch(output, /<df-checkbox[^>]*id="archive"/);
    assert.doesNotMatch(output, /TODO\(df-migration checkbox\.review\): \[human\]/);
    assert.match(output, /<div class="form-check form-switch">/);
    assert.match(output, /<input class="form-check-input" type="radio" id="daily" name="frequency" \/>/);
  });

  it('writes the checkbox guide', async () => {
    await migrate();

    assert.match(context.tree.readContent('/.df-migration/checkbox/guide.md'), /# Checkbox Migration Guide/);
  });

  it('does not duplicate edits or TODOs when run repeatedly', async () => {
    await expectSchematicIdempotent(runner, 'migrate-checkbox', context);
  });
});
