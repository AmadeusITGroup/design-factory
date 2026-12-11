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
import { radioMigration } from './migration';

const RADIO_TODO_CODES = [
  'radio.review',
  'radio.style',
  'radio.missing-accessible-name',
  'radio.mixed-form-binding',
  'radio.no-form-binding',
  'radio.dynamic-name',
  'radio.missing-label',
  'radio.ambiguous-container',
  'radio.indirect-component-imports'
];

describe('migrate-radio schematic', () => {
  const runner = new SchematicTestRunner('schematics', require.resolve('../../collection.json'));
  let context: ComponentMigrationTestContext;

  beforeEach(() => {
    context = setupComponentMigrationTest(runner, __dirname);
  });

  afterEach(() => {
    cleanupComponentMigrationTest(context);
  });

  it('counts legacy radio usages without reporting other component migrations', async () => {
    await runner.runSchematic('migrate-radio', { project: 'app', scan: true }, context.tree);

    assert.ok(context.logs.includes('radio: 85 usages'));
    assert.ok(!context.logs.some((message) => message.startsWith('button:')));
    assert.ok(!context.logs.some((message) => message.startsWith('tooltip:')));
  });

  it('migrates representative radio structures, styles, unsupported cases, and TODOs', async () => {
    await runner.runSchematic('migrate-radio', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'mechanical-radio.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'bindings-radio.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'sizes-radio.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'non-standalone-radio.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'non-standalone-radio.module.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'control-flow-radio.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'template-outlet-radio.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'generalized-bindings-radio.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'layout-wrapped-radio.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'bound-form-control-name-radio.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'partial-sequence-radio.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'missing-legend-radio.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'loop-index-checked-radio.component.ts');

    expectTestCaseOutputFile(context.tree, __dirname, 'mechanical-radio.component.scss');
    assert.match(context.tree.readContent('/.df-migration/radio/guide.md'), /### `radio\.style`/);
    assert.match(
      context.tree.readContent('/mechanical-radio.component.scss'),
      /TODO\(df-migration radio\.style\): \[human\]/
    );

    expectTestCaseOutputFile(context.tree, __dirname, 'skipped-radio.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'no-form-binding-radio.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'partially-migrated-radio.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'indirect-imports-radio.component.ts');

    expectTestCaseOutputFile(context.tree, __dirname, 'accordion-and-card-radio.component.ts');

    // Regression test: a layout/spacing wrapper (e.g. `d-flex`) containing more than one
    // significant child must never be treated as a single-item layout wrapper (see
    // `parseLayoutWrappedRadioItem`), since doing so previously set the wrapped item's `root` span
    // to the whole multi-child wrapper, silently discarding the other children and, when another
    // edit also targeted one of them, corrupting the output.
    expectTestCaseOutputFile(context.tree, __dirname, 'mixed-content-layout-wrapper-radio.component.ts');

    // A `.form-check` item with unsupported sibling content (e.g. a popover trigger) next to a
    // recognized item still gets its `<input>` + label replaced with `<df-radio>`, leaving the
    // rest of its wrapper untouched, as long as it is not the only item in the group (see
    // `parseLooseFormCheckRadioItem` and `hasViableLooseComposition`).
    expectTestCaseOutputFile(context.tree, __dirname, 'loose-structure-radio.component.ts');

    // Exercises 3 new behaviors introduced by the bottom-up algorithm rewrite: an anchor with no
    // resolvable label still converts to `<df-radio>` (flagged `radio.missing-label`); an
    // `<ng-template>` referenced by more than one `*ngTemplateOutlet` keeps its `<df-radio-group>`
    // nested inside the template itself (flagged `radio.ambiguous-container`) instead of picking
    // one call site; and a `@for` loop with no enclosing fieldset/`role="radiogroup"` gets a
    // synthesized `<df-radio-group>` wrapped around the whole loop block, not duplicated per item.
    expectTestCaseOutputFile(context.tree, __dirname, 'new-behaviors-radio.component.ts');

    const output = [
      '/mechanical-radio.component.ts',
      '/mechanical-radio.component.scss',
      '/bindings-radio.component.ts',
      '/sizes-radio.component.ts',
      '/skipped-radio.component.ts',
      '/no-form-binding-radio.component.ts',
      '/partially-migrated-radio.component.ts',
      '/indirect-imports-radio.component.ts',
      '/control-flow-radio.component.ts',
      '/template-outlet-radio.component.ts',
      '/generalized-bindings-radio.component.ts',
      '/new-behaviors-radio.component.ts'
    ]
      .map((filePath) => context.tree.readContent(filePath))
      .join('\n');

    for (const code of RADIO_TODO_CODES) {
      assert.ok(output.includes(`TODO(df-migration ${code})`), code);
    }
  });

  it('does not duplicate TODOs when run repeatedly', async () => {
    await expectSchematicIdempotent(runner, 'migrate-radio', context);
  });

  it('places synthesized group TODOs directly before the generated group', () => {
    const template = `
      <div class="layout">
        <div class="form-check">
          <input class="form-check-input" type="radio" value="one" formControlName="choice" />
          <label class="form-check-label">One</label>
        </div>
        <div class="form-check">
          <input class="form-check-input" type="radio" value="two" formControlName="choice" />
          <label class="form-check-label">Two</label>
        </div>
      </div>
    `;

    const result = radioMigration.migrateTemplate!(template);

    assert.match(
      result.content,
      /TODO\(df-migration radio\.review\)[\s\S]*\n\s*<df-radio-group formControlName="choice">/
    );
    assert.doesNotMatch(
      result.content,
      /<df-radio-group formControlName="choice">[\s\S]*TODO\(df-migration radio\.review\)/
    );
  });

  it('climbs through a switch block when resolving a shared radio group', () => {
    const template = `
      <fieldset role="radiogroup" aria-label="Delivery mode">
        @switch (deliveryMode) {
          @case ('express') {
            <div class="form-check">
              <input class="form-check-input" type="radio" value="express" formControlName="mode" />
              <label class="form-check-label">Express</label>
            </div>
          }
          @default {
            <div class="form-check">
              <input class="form-check-input" type="radio" value="standard" formControlName="mode" />
              <label class="form-check-label">Standard</label>
            </div>
          }
        }
      </fieldset>
    `;

    const result = radioMigration.migrateTemplate!(template);

    assert.match(
      result.content,
      /<df-radio-group(?=[^>]*\bformControlName="mode")(?=[^>]*\baria-label="Delivery mode")[^>]*>/
    );
    assert.match(result.content, /@switch \(deliveryMode\)/);
    assert.match(result.content, /<df-radio value="express">Express<\/df-radio>/);
    assert.match(result.content, /<df-radio value="standard">Standard<\/df-radio>/);
    const parsed = parseTemplate(result.content, 'radio.html', { preserveWhitespaces: true });
    assert.deepEqual(parsed.errors ?? [], [], result.content);
  });

  it('places missing-label TODOs directly before radios whose replacement includes a wrapping label', () => {
    const template = `
      <div>
        <label>
          <input class="form-check-input" type="radio" value="one" formControlName="choice" />
        </label>
        <label>
          <input class="form-check-input" type="radio" value="two" formControlName="choice" />
        </label>
      </div>
    `;

    const result = radioMigration.migrateTemplate!(template);

    assert.equal((result.content.match(/TODO\(df-migration radio\.missing-label\)/g) ?? []).length, 2);
    assert.doesNotMatch(result.content, /<label>[\s\S]*TODO\(df-migration radio\.missing-label\)/);
    assert.match(result.content, /TODO\(df-migration radio\.missing-label\)[\s\S]*<df-radio value="one"><\/df-radio>/);
  });

  it('does not overlap edits for a bare boundary anchor whose gathered label extends past its own node', () => {
    // Regression test: a `boundary`-kind group whose last anchor has no wrapping `<label>` or
    // `.form-check` element (a bare `<input>` directly followed by a plain-text/interpolation
    // label gathered by `resolveRadioAnchor`'s fallback mode) used to compute the synthesized
    // `<df-radio-group>` closing tag from that anchor's own (narrower) node span, landing it
    // inside the anchor's actual (wider) replaced range and throwing "Overlapping template edits".
    const template = `
      <div>
        <div class="form-check">
          <input class="form-check-input" type="radio" [value]="commissionOptions.chl" formControlName="commission" />
          <label class="form-check-label">{{ 'CHL_EUS_CHL' | translate }}</label>
        </div>
        <input class="form-check-input" type="radio" [value]="commissionOptions.both" [disabled]="true" formControlName="commission" />
        {{ 'CHL_EUS_BOTH' | translate }}
      </div>
    `;

    const result = radioMigration.migrateTemplate!(template);

    assert.match(result.content, /<df-radio-group formControlName="commission">/);
    assert.match(
      result.content,
      /<df-radio \[value]="commissionOptions.both" \[disabled]="true">\{\{ 'CHL_EUS_BOTH' \| translate }}<\/df-radio>\s*<\/df-radio-group>/
    );
  });

  it('escapes a double-quoted string literal in a bound `[value]` expression so the migrated template stays parseable', () => {
    // Regression test: `unparse` renders string literals with double quotes (matching upstream
    // Angular's own unparser). A bound `[value]` expression that is itself a string literal (e.g.
    // `[value]="'YES'"`) used to be spliced verbatim into the synthesized `[value]="..."`
    // double-quoted HTML attribute, prematurely closing it (`[value]=""YES""`) and producing
    // unparsable markup (seen in a real customer template using a string-literal radio value).
    const template = `
      <div>
        <input class="form-check-input" type="radio" [value]="'YES'" [(ngModel)]="status" />
        <label class="form-check-label">{{ 'CHL_EUS_CHL' | translate }}</label>
        <input class="form-check-input" type="radio" [value]="'NO'" [(ngModel)]="status" />
        <label class="form-check-label">{{ 'CHL_EUS_BOTH' | translate }}</label>
      </div>
    `;

    const result = radioMigration.migrateTemplate!(template);

    assert.match(result.content, /\[value]="&quot;YES&quot;"/);
    assert.match(result.content, /\[value]="&quot;NO&quot;"/);
    const parsed = parseTemplate(result.content, 'radio.html', { preserveWhitespaces: true });
    assert.deepEqual(parsed.errors ?? [], [], result.content);
  });

  it('escapes double quotes in a `[checked]` comparison\'s non-literal "other side" when synthesizing `[value]`', () => {
    // Regression test: when an item's value comes from the *other side* of a legacy
    // `[checked]="model === X"` comparison (no explicit `[value]` attribute), `getItemValueExpression`
    // used to splice `X`'s unparsed text directly into the synthesized `[value]="..."` double-quoted
    // attribute without escaping it. If `X` isn't a bare string literal but merely *contains* one
    // (e.g. a ternary like `(flag ? 'x' : 'y')`), `unparse` still renders that inner literal with
    // double quotes, so the unescaped result (`[value]="(flag ? "x" : "y")"`) prematurely closed the
    // attribute and produced unparsable markup.
    const template = `
      <div>
        <div class="form-check">
          <input class="form-check-input" type="radio" [checked]="selected === 'A'" (click)="selected = 'A'" />
          <label class="form-check-label">A</label>
        </div>
        <div class="form-check">
          <input class="form-check-input" type="radio" [checked]="selected === (flag ? 'x' : 'y')" (click)="selected = (flag ? 'x' : 'y')" />
          <label class="form-check-label">B</label>
        </div>
      </div>
    `;

    const result = radioMigration.migrateTemplate!(template);

    assert.match(result.content, /\[value]="\(flag \? &quot;x&quot; : &quot;y&quot;\)"/);
    const parsed = parseTemplate(result.content, 'radio.html', { preserveWhitespaces: true });
    assert.deepEqual(parsed.errors ?? [], [], result.content);
  });

  it('converts a legacy interpolation-style name binding into a valid JS expression instead of leaving raw `{{ }}` syntax', () => {
    // Regression test: `name="logicOperator-{{ i }}"` (mixed static text + expression) is parsed
    // by Angular as a *bound* `name` input whose value is an `Interpolation` AST. Splicing that
    // straight back out with `unparse` reconstructed HTML-interpolation syntax
    // (`[name]="logicOperator-{{ i }}"`), which is invalid inside a property-binding expression
    // (seen in a real customer template using an interpolated, per-row `name` attribute).
    const template = `
      <div>
        <input class="form-check-input" type="radio" [value]="'A'" [(ngModel)]="status" name="row-{{ i }}" />
        <label class="form-check-label">{{ 'CHL_EUS_CHL' | translate }}</label>
        <input class="form-check-input" type="radio" [value]="'B'" [(ngModel)]="status" name="row-{{ i }}" />
        <label class="form-check-label">{{ 'CHL_EUS_BOTH' | translate }}</label>
      </div>
    `;

    const result = radioMigration.migrateTemplate!(template);

    assert.match(result.content, /\[name]="&quot;row-&quot; \+ \(i\)"/);
    const parsed = parseTemplate(result.content, 'radio.html', { preserveWhitespaces: true });
    assert.deepEqual(parsed.errors ?? [], [], result.content);
  });

  it('preserves an `i18n` attribute from a wrapping `<label class="form-check-label">` on the migrated `<df-radio>`', () => {
    // Regression test: a `.form-check-label` `<label>` wrapping the anchor `<input>` had its
    // `i18n` marker dropped during migration, because only its *inner content* (not its own start
    // tag attributes) was carried over into the synthesized `<df-radio>`, silently losing the
    // translation marker.
    const template = `
      <div role="radiogroup">
        <div class="form-check">
          <input class="form-check-input" type="radio" [value]="true" formControlName="allowed" />
          <label i18n="@@ns.allow" class="form-check-label">Allow</label>
        </div>
        <div class="form-check">
          <input class="form-check-input" type="radio" [value]="false" formControlName="allowed" />
          <label i18n="@@ns.forbid" class="form-check-label">Forbid</label>
        </div>
      </div>
    `;

    const result = radioMigration.migrateTemplate!(template);

    assert.match(result.content, /<df-radio \[value]="true" i18n="@@ns\.allow">Allow<\/df-radio>/);
    assert.match(result.content, /<df-radio \[value]="false" i18n="@@ns\.forbid">Forbid<\/df-radio>/);
    const parsed = parseTemplate(result.content, 'radio.html', { preserveWhitespaces: true });
    assert.deepEqual(parsed.errors ?? [], [], result.content);
  });

  it('preserves an `i18n` attribute from a sibling `<span class="form-check-label">` on the migrated `<df-radio>`', () => {
    // Same loss as the wrapping-`<label>` case above, but for the sibling-`<span>` label
    // resolution mode (anchor `<input>` not nested inside a `<label>`).
    const template = `
      <div role="radiogroup">
        <div class="form-check">
          <input class="form-check-input" type="radio" [value]="true" formControlName="allowed" />
          <span i18n="@@ns.allow" class="form-check-label">Allow</span>
        </div>
        <div class="form-check">
          <input class="form-check-input" type="radio" [value]="false" formControlName="allowed" />
          <span i18n="@@ns.forbid" class="form-check-label">Forbid</span>
        </div>
      </div>
    `;

    const result = radioMigration.migrateTemplate!(template);

    assert.match(result.content, /<df-radio \[value]="true" i18n="@@ns\.allow">Allow<\/df-radio>/);
    assert.match(result.content, /<df-radio \[value]="false" i18n="@@ns\.forbid">Forbid<\/df-radio>/);
    const parsed = parseTemplate(result.content, 'radio.html', { preserveWhitespaces: true });
    assert.deepEqual(parsed.errors ?? [], [], result.content);
  });

  it('preserves a static `aria-label` (and its `i18n-aria-label` marker) from the anchor `<input>` on the migrated `<df-radio>`', () => {
    // `<df-radio>` has no separate label element paired via `id`/`for`, so an anchor `<input>`'s
    // `aria-label` (its only way to carry an accessible name when there is no visible label
    // content) must be re-attached to the migrated `<df-radio>` itself, along with its
    // `i18n-aria-label` translation marker, if present.
    const template = `
      <div role="radiogroup">
        <div class="form-check">
          <input class="form-check-input" type="radio" [value]="true" aria-label="Allow" i18n-aria-label="@@ns.allow" formControlName="allowed" />
        </div>
        <div class="form-check">
          <input class="form-check-input" type="radio" [value]="false" aria-label="Forbid" formControlName="allowed" />
        </div>
      </div>
    `;

    const result = radioMigration.migrateTemplate!(template);

    assert.match(
      result.content,
      /<df-radio \[value]="true" aria-label="Allow" i18n-aria-label="@@ns\.allow"><\/df-radio>/
    );
    assert.match(result.content, /<df-radio \[value]="false" aria-label="Forbid"><\/df-radio>/);
    const parsed = parseTemplate(result.content, 'radio.html', { preserveWhitespaces: true });
    assert.deepEqual(parsed.errors ?? [], [], result.content);
  });

  it('preserves static values and non-group input attributes while removing group-level attributes', () => {
    const template = `
      <div role="radiogroup">
        <div class="form-check">
          <input
            class="form-check-input custom-radio"
            type="radio"
            id="quoted"
            value='a"b'
            name="choice"
            formControlName="choice"
            data-test-id="quoted-radio"
            title="Quoted option"
            i18n-title="@@quoted-title"
            required
          />
          <label class="form-check-label">Quoted</label>
        </div>
      </div>
    `;

    const result = radioMigration.migrateTemplate!(template);

    assert.match(
      result.content,
      /<df-radio value="a&quot;b" class="custom-radio" id="quoted" data-test-id="quoted-radio" title="Quoted option" required i18n-title="@@quoted-title">Quoted<\/df-radio>/
    );
    assert.match(result.content, /<df-radio-group formControlName="choice">/);
    assert.doesNotMatch(result.content, /<df-radio(?:\s|>)[^>]*\bname=/);
    assert.doesNotMatch(result.content, /<df-radio(?:\s|>)[^>]*formControlName=/);
    const parsed = parseTemplate(result.content, 'radio.html', { preserveWhitespaces: true });
    assert.deepEqual(parsed.errors ?? [], [], result.content);
  });

  it('preserves property and attribute aria-label bindings on the migrated radio', () => {
    const template = `
      <div role="radiogroup">
        <div class="form-check">
          <input class="form-check-input" type="radio" [aria-label]="label" [attr.aria-label]="attrLabel" formControlName="choice" />
          <label class="form-check-label">Choice</label>
        </div>
      </div>
    `;

    const result = radioMigration.migrateTemplate!(template);

    assert.match(result.content, /\[aria-label\]="label"/);
    assert.match(result.content, /\[attr\.aria-label\]="attrLabel"/);
    const parsed = parseTemplate(result.content, 'radio.html', { preserveWhitespaces: true });
    assert.deepEqual(parsed.errors ?? [], [], result.content);
  });

  it('hoists a static checked selection to an unbound radio group', () => {
    const template = `
      <div role="radiogroup">
        <div class="form-check">
          <input class="form-check-input" type="radio" name="choice" value="a" checked />
          <label class="form-check-label">Option A</label>
        </div>
        <div class="form-check">
          <input class="form-check-input" type="radio" name="choice" value="b" />
          <label class="form-check-label">Option B</label>
        </div>
      </div>
    `;

    const result = radioMigration.migrateTemplate!(template);

    assert.match(result.content, /<df-radio-group value="a">/);
    assert.doesNotMatch(result.content, /<df-radio(?:\s|>)[^>]*\bchecked\b/);
    const parsed = parseTemplate(result.content, 'radio.html', { preserveWhitespaces: true });
    assert.deepEqual(parsed.errors ?? [], [], result.content);
  });

  it('leaves checked comparisons without write-back for manual review', () => {
    const template = `
      <div role="radiogroup">
        <div class="form-check">
          <input class="form-check-input" type="radio" value="a" [checked]="selected === 'a'" />
          <label class="form-check-label">Option A</label>
        </div>
        <div class="form-check">
          <input class="form-check-input" type="radio" value="b" [checked]="selected === 'b'" />
          <label class="form-check-label">Option B</label>
        </div>
      </div>
    `;

    const result = radioMigration.migrateTemplate!(template);

    assert.match(result.content, /TODO\(df-migration radio\.mixed-form-binding\)/);
    assert.match(result.content, /<input[^>]*\[checked\]="selected === 'a'"/);
    assert.match(result.content, /<input[^>]*\[checked\]="selected === 'b'"/);
  });

  it('preserves an unrelated secondary checked event on the migrated radio', () => {
    const template = `
      <div role="radiogroup">
        <div class="form-check">
          <input class="form-check-input" type="radio" value="a"
            [checked]="selected === 'a'"
            (change)="selected = 'a'"
            (click)="trackClick()" />
          <label class="form-check-label">Option A</label>
        </div>
        <div class="form-check">
          <input class="form-check-input" type="radio" value="b"
            [checked]="selected === 'b'"
            (change)="selected = 'b'"
            (click)="trackClick()" />
          <label class="form-check-label">Option B</label>
        </div>
      </div>
    `;

    const result = radioMigration.migrateTemplate!(template);

    assert.match(result.content, /<df-radio-group \[\(value\)\]="selected">/);
    assert.match(result.content, /<df-radio value="a" \(click\)="trackClick\(\)">Option A<\/df-radio>/);
    assert.match(result.content, /<df-radio value="b" \(click\)="trackClick\(\)">Option B<\/df-radio>/);
  });

  it('removes any leftover `role` attribute (static or bound, whatever its value) from the migrated df-radio-group', () => {
    const template = `
      <fieldset role="group" [attr.role]="dynamicRole" aria-labelledby="choice-group">
        <legend id="choice-group">Choice</legend>
        <div class="form-check">
          <input class="form-check-input" type="radio" name="choice" value="a" />
          <label class="form-check-label">Option A</label>
        </div>
        <div class="form-check">
          <input class="form-check-input" type="radio" name="choice" value="b" />
          <label class="form-check-label">Option B</label>
        </div>
      </fieldset>
    `;

    const result = radioMigration.migrateTemplate!(template);

    assert.match(result.content, /<df-form-field/);
    assert.match(result.content, /<df-radio-group>/);
    assert.doesNotMatch(result.content, /role/);
    const parsed = parseTemplate(result.content, 'radio.html', { preserveWhitespaces: true });
    assert.deepEqual(parsed.errors ?? [], [], result.content);
  });

  it('adds radio imports when converting a group without a reactive value binding', () => {
    const template = `
      <div role="radiogroup">
        <div class="form-check">
          <input class="form-check-input" type="radio" name="choice" value="a" />
          <label class="form-check-label">Option A</label>
        </div>
        <div class="form-check">
          <input class="form-check-input" type="radio" name="choice" value="b" />
          <label class="form-check-label">Option B</label>
        </div>
      </div>
    `;

    const result = radioMigration.migrateTemplate!(template);

    assert.deepEqual(result.standaloneImports, [
      { moduleName: '@design-factory/angular/radio', symbolName: 'DfRadioGroup' },
      { moduleName: '@design-factory/angular/radio', symbolName: 'DfRadio' }
    ]);
  });

  it('does not overlap edits for adjacent bare radio inputs', () => {
    const template = `
      <div role="radiogroup">
        <input class="form-check-input" type="radio" value="a" formControlName="choice" /> A
        <input class="form-check-input" type="radio" value="b" formControlName="choice" /> B
      </div>
    `;

    const result = radioMigration.migrateTemplate!(template);

    assert.match(result.content, /<df-radio value="a">A<\/df-radio>/);
    assert.match(result.content, /<df-radio value="b">B<\/df-radio>/);
    const parsed = parseTemplate(result.content, 'radio.html', { preserveWhitespaces: true });
    assert.deepEqual(parsed.errors ?? [], [], result.content);
  });
});
