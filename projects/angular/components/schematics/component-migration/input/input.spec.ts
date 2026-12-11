import { parseTemplate } from '@angular/compiler';
import { SchematicTestRunner } from '@angular-devkit/schematics/testing';
import assert from 'node:assert';
import { readdirSync } from 'node:fs';
import { join, relative } from 'node:path';
import { afterEach, beforeEach, describe, it } from 'node:test';
import * as ts from 'typescript';
import {
  cleanupComponentMigrationTest,
  ComponentMigrationTestContext,
  expectSchematicIdempotent,
  expectTestCaseOutputFile,
  setupComponentMigrationTest
} from '../shared/testing';
import { findTemplateElements, findTextAttribute, getStaticClassTokens } from '../shared/template-edits';
import { inputMigration } from './migration';

describe('input Angular fixtures', () => {
  it('strictly checks fixtures, with only documented native-reference errors left for AI review', async () => {
    const { createCompilerHost, NgtscProgram, readConfiguration } = await import('@angular/compiler-cli');
    const { rootNames, options, errors } = readConfiguration(join(__dirname, 'test-cases/tsconfig.json'));
    const program = new NgtscProgram(rootNames, options, createCompilerHost({ options }));
    const diagnostics = [
      ...errors,
      ...program.getTsOptionDiagnostics(),
      ...program.getNgOptionDiagnostics(),
      ...program.getTsSyntacticDiagnostics(),
      ...program.getTsSemanticDiagnostics(),
      ...program.getNgStructuralDiagnostics(),
      ...program.getNgSemanticDiagnostics()
    ].filter((diagnostic) => diagnostic.category === ts.DiagnosticCategory.Error);
    const referenceErrors = diagnostics.filter(
      (diagnostic) =>
        diagnostic.code === 2339 &&
        ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n') ===
          "Property 'blur' does not exist on type 'DfInput'." &&
        ['test-cases/output/skipped-input.component.ts', 'test-cases/output/skipped-group.component.ts'].includes(
          relative(__dirname, diagnostic.file!.fileName).replaceAll('\\', '/')
        )
    );
    assert.deepEqual(
      referenceErrors.map((diagnostic) => relative(__dirname, diagnostic.file!.fileName).replaceAll('\\', '/')).sort(),
      ['test-cases/output/skipped-group.component.ts', 'test-cases/output/skipped-input.component.ts']
    );
    for (const diagnostic of referenceErrors) {
      assert.ok(diagnostic.file!.text.includes('TODO(df-migration input.native-reference)'));
    }
    const unexpected = diagnostics.filter((diagnostic) => !referenceErrors.includes(diagnostic));
    assert.equal(
      unexpected.length,
      0,
      ts.formatDiagnostics(unexpected, {
        getCanonicalFileName: (fileName) => fileName,
        getCurrentDirectory: () => __dirname,
        getNewLine: () => '\n'
      })
    );
  });
});

describe('input template migration', () => {
  function migrate(template: string): string {
    return inputMigration.migrateTemplate!(template).content;
  }

  it('migrates reference-dependent inputs and leaves their consumers for AI review', () => {
    const template =
      '<label class="form-label" for="search">Search</label>\n' +
      '<input class="form-control" id="search" #nativeInput (keyup.enter)="nativeInput.blur()" />';
    const output = migrate(template);
    assert.match(output, /TODO\(df-migration input\.native-reference\)/);
    assert.match(output, /#nativeInput now resolves to DfInput instead of HTMLInputElement/);
    assert.ok(output.includes('#nativeInput (keyup.enter)="nativeInput.blur()"'));
    assert.match(output, /\bdfInput\b/);
    assert.doesNotMatch(output, /input\.unsupported-/);
    assert.match(output, /<df-label class="mb-3" for="search">Search<\/df-label>/);
    assert.equal(migrate(output), output);
  });

  it('retains explicit directive references without warning that their exported value changes', () => {
    const output = migrate('<input class="form-control" [(ngModel)]="query" #model="ngModel" />');
    assert.match(output, /\bdfInput\b/);
    assert.ok(output.includes('#model="ngModel"'));
    assert.doesNotMatch(output, /input\.native-reference|input\.unsupported-/);
  });

  it('moves text-only information tooltips to df-label while preserving content, required state and translations', () => {
    for (const directive of ['ngbTooltip', 'dfTooltip']) {
      for (const attribute of [
        `${directive}="Select where you want to make this app available for administration"`,
        `[${directive}]="'Advice &amp; &quot;details&quot;'"`,
        `${directive}="Advice for {{ target }}"`
      ]) {
        const template =
          '<label for="item-select" i18n="@@availability">Available to' +
          '<span class="mandatory-indicator" aria-hidden="true">*</span>' +
          `<span class="fa-info-circle fa-solid ps-1 text-gray-600" ${attribute} ` +
          `i18n-${directive}="@@availability.help"></span></label>`;
        const result = inputMigration.migrateTemplate!(template);
        assert.match(
          result.content,
          /<df-label for="item-select" i18n="@@availability" class="d-inline-block" required/
        );
        assert.ok(result.content.includes(attribute.replace(directive, 'infoTooltip')));
        assert.ok(result.content.includes('i18n-infoTooltip="@@availability.help"'));
        assert.match(result.content, /input\.info-aria-label.*Fill the df-label infoAriaLabel input/);
        assert.ok(result.content.includes('Available to'));
        assert.doesNotMatch(result.content, /fa-info-circle|mandatory-indicator|input\.unsupported-/);
        assert.deepEqual(result.standaloneImports, [
          { moduleName: '@design-factory/angular/form-field', symbolName: 'DfLabel' }
        ]);
        assert.equal(parseTemplate(result.content, 'label-tooltip.html').errors, null);
        assert.equal(migrate(result.content), result.content);
      }
    }
  });

  it('migrates information tooltips inside new fields and preserves horizontal label layout review', () => {
    for (const [prefix, suffix, classes] of [
      ['<div>', '<input class="form-control" id="field" /></div>', 'form-label'],
      ['<div class="row">', '<div><input class="form-control" id="field" /></div></div>', 'col-form-label']
    ]) {
      const output = migrate(
        `${prefix}<label class="${classes}" for="field">Field` +
          '<i class="fa-circle-info" dfTooltip="Field information"></i></label>' +
          suffix
      );
      assert.ok(output.includes('infoTooltip="Field information"'));
      assert.match(output, /input\.info-aria-label/);
      assert.doesNotMatch(output, /<i\b|input\.unsupported-/);
      if (classes === 'form-label') {
        assert.match(output, /<df-form-field>/);
        assert.match(output, /<df-label infoTooltip="Field information">/);
      } else {
        assert.match(output, /class="col-form-label d-inline-block"/);
        assert.match(output, /input\.label-layout.*\[human\]/);
      }
      assert.equal(migrate(output), output);
    }
    for (const [start, end] of [
      ['<div>', '</div>'],
      ['<df-form-field>', '</df-form-field>']
    ]) {
      const output = migrate(
        `${start}<label class="form-label" for="file-pattern">File pattern` +
          '<span class="fa-info-circle" ngbTooltip="Use *.csv files"></span></label>' +
          `<input class="form-control" id="file-pattern" />${end}`
      );
      assert.match(output, /<df-form-field>/);
      assert.ok(output.includes('infoTooltip="Use *.csv files"'));
      assert.match(output, /input\.info-aria-label/);
      assert.doesNotMatch(output, /<label\b|input\.unsupported-/);
      assert.equal(migrate(output), output);
    }
  });

  it('keeps template, ambiguous and behaviorful label tooltips native for review', () => {
    for (const directive of ['ngbTooltip', 'dfTooltip']) {
      for (const icon of [
        `<span class="fa-info-circle" [${directive}]="helpTemplate"></span>`,
        `<span class="fa-info-circle" [${directive}]="helpText"></span>`,
        `<span class="fa-info-circle" ${directive}="Help" placement="bottom"></span>`,
        `<span class="fa-info-circle" ${directive}="Help" (click)="openHelp()"></span>`,
        `<span class="fa-info-circle" ${directive}="Help" #helpIcon></span>`,
        `<span class="fa-info-circle" ${directive}="Help">More information</span>`,
        `<span class="fa-info-circle" ${directive}="Help" appCustomTooltip></span>`,
        `<div><span class="fa-info-circle" ${directive}="Help"></span></div>`,
        `@if (showHelp) { <span class="fa-info-circle" ${directive}="Help"></span> }`,
        `<span class="fa-info-circle" ${directive}="First"></span><span class="fa-info-circle" ${directive}="Second"></span>`,
        `<span class="fa-search" ${directive}="Search"></span>`,
        `<span class="fa-info-circle" ngbTooltip="Help" dfTooltip="Help"></span>`
      ]) {
        const label = `<label class="form-label" for="field">Field${icon}</label>`;
        const output = migrate('<ng-template #helpTemplate>Template help</ng-template>' + label);
        assert.ok(output.includes(label));
        assert.match(output, /label information tooltip requires/);
        assert.doesNotMatch(output, /<df-label|infoTooltip|input\.info-aria-label/);
        assert.equal(migrate(output), output);
      }
    }
  });

  it('leaves visually-hidden labels native without TODOs, imports or form-field wrapping', () => {
    for (const classes of ['visually-hidden', 'form-label visually-hidden', 'visually-hidden col-form-label']) {
      const label = `<label class="${classes}" for="search" i18n="@@search">Search</label>`;
      const result = inputMigration.migrateTemplate!(label);
      assert.equal(result.content, label);
      assert.equal(result.standaloneImports?.length ?? 0, 0);
      assert.equal(inputMigration.countLegacyTemplateUsages(label), 0);
      const output = migrate(`<div>${label}<input class="form-control" id="search" /></div>`);
      assert.ok(output.includes(label));
      assert.match(output, /\bdfInput\b/);
      assert.doesNotMatch(output, /<df-label|<df-form-field|input\.unsupported-/);
      assert.equal(migrate(output), output);
    }
  });

  it('adds form-label spacing only when the migration does not create an enclosing field', () => {
    for (const classes of ['form-label', 'form-label fw-medium', 'form-label mb-3', 'form-label col-form-label']) {
      for (const [prefix, suffix, newField] of [
        ['', '', false],
        ['<div class="row">', '<input class="form-control" id="field" /></div>', false],
        ['<df-form-field>', '<input dfInput id="field" /></df-form-field>', false],
        ['<div class="mb-5">', '<input class="form-control" id="field" /></div>', true],
        [
          '<div>',
          '<div class="input-group"><input class="form-control" id="field" /><span class="input-group-text">@</span></div></div>',
          true
        ]
      ] as const) {
        const output = migrate(`${prefix}<label class="${classes}" for="field">Field</label>${suffix}`);
        const [label] = findTemplateElements(output, (element) => element.name === 'df-label');
        const tokens = getStaticClassTokens(label);
        assert.equal(tokens.filter((name) => name === 'mb-3').length, !newField || classes.includes('mb-3') ? 1 : 0);
        assert.equal(tokens.includes('fw-medium'), classes.includes('fw-medium'));
        assert.ok(!tokens.includes('form-label'));
        assert.ok(!tokens.includes('d-inline-block'));
        assert.equal(migrate(output), output);
      }
    }
  });

  it('adds inline-block to labels without form-label, including col-form-label and newly wrapped labels', () => {
    for (const attributes of [
      '',
      'class',
      'class=""',
      'class="col-sm-3 col-form-label col-form-label-sm"',
      'class="form-control-label"',
      'class="d-inline-block custom-label"'
    ]) {
      for (const wrap of [false, true]) {
        const label = `<label ${attributes} for="field" i18n="@@field">Field</label>`;
        const output = migrate(wrap ? `<div>${label}<input class="form-control" id="field" /></div>` : label);
        const [migrated] = findTemplateElements(output, (element) => element.name === 'df-label');
        const tokens = getStaticClassTokens(migrated);
        assert.equal(tokens.filter((name) => name === 'd-inline-block').length, 1);
        assert.ok(!tokens.includes('mb-3'));
        assert.equal(tokens.includes('col-form-label'), !wrap && attributes.includes('col-form-label'));
        assert.equal(tokens.includes('col-form-label-sm'), !wrap && attributes.includes('col-form-label-sm'));
        assert.ok(!tokens.includes('form-control-label'));
        assert.equal(tokens.includes('col-sm-3'), attributes.includes('col-sm-3'));
        assert.equal(tokens.includes('custom-label'), attributes.includes('custom-label'));
        assert.ok(output.includes('i18n="@@field"'));
        if (wrap) {
          assert.match(output, /<df-form-field>/);
        }
        assert.equal(migrate(output), output);
      }
    }
  });

  it('retains horizontal label classes with a human layout TODO unless a new field wraps them', () => {
    for (const classes of [
      'col-form-label',
      'col-form-label-sm',
      'col-form-label col-form-label-sm',
      'col-form-label-lg',
      'form-label col-form-label col-form-label-lg'
    ]) {
      for (const [prefix, suffix, newField] of [
        ['', '', false],
        ['<div class="row">', '<div class="col-sm-9"><input class="form-control" id="field" /></div></div>', false],
        ['<df-form-field>', '<input dfInput id="field" /></df-form-field>', false],
        ['<div class="mb-5">', '<input class="form-control" id="field" /></div>', true],
        [
          '<div>',
          '<div class="input-group"><input class="form-control" id="field" /><span class="input-group-text">@</span></div></div>',
          true
        ]
      ] as const) {
        const output = migrate(
          `${prefix}<label class="custom-label ${classes}" for="field" i18n="@@field">Field</label>${suffix}`
        );
        const [label] = findTemplateElements(output, (element) => element.name === 'df-label');
        const tokens = getStaticClassTokens(label);
        const originalLayoutClasses = classes.split(' ').filter((name) => name.startsWith('col-form-label'));
        assert.deepEqual(
          tokens.filter((name) => name.startsWith('col-form-label')),
          newField ? [] : originalLayoutClasses
        );
        assert.ok(tokens.includes('custom-label'));
        assert.equal(tokens.includes('mb-3'), !newField && classes.split(' ').includes('form-label'));
        assert.equal(tokens.includes('d-inline-block'), !classes.split(' ').includes('form-label'));
        assert.equal(
          findTextAttribute(label, 'size')?.value,
          classes.includes('col-form-label-sm') ? 'sm' : classes.includes('col-form-label-lg') ? 'lg' : undefined
        );
        if (newField) {
          assert.doesNotMatch(output, /input\.label-layout/);
        } else {
          assert.match(output, /TODO\(df-migration input\.label-layout\): \[human\].*Change this layout/);
        }
        assert.ok(output.includes('i18n="@@field"'));
        assert.doesNotMatch(output, /input\.unsupported-/);
        assert.equal(migrate(output), output);
      }
    }
  });

  it('migrates native numeric form contracts and unbound numeric controls without changing native constraints', () => {
    for (const binding of [
      '',
      '[(ngModel)]="amount"',
      '[ngModel]="amount" (ngModelChange)="amount = $event"',
      '[formControl]="amountControl"',
      'formControlName="amount"',
      '[value]="12.5"',
      '[value]="-2"',
      '[value]="null"'
    ]) {
      const result = inputMigration.migrateTemplate!(
        `<input class="form-control form-control-sm" type="number" ${binding} ` +
          'min="0" [max]="maximum" step="0.01" inputmode="decimal" (change)="changed($event)" />'
      );
      assert.match(result.content, /\bdfNumberInput dfSize="sm"/);
      assert.ok(result.content.includes(`type="number" ${binding}`));
      assert.ok(
        result.content.includes('min="0" [max]="maximum" step="0.01" inputmode="decimal" (change)="changed($event)"')
      );
      assert.ok(result.standaloneImports?.some((requirement) => requirement.symbolName === 'DfNumberInput'));
      assert.doesNotMatch(result.content, /input\.unsupported-/);
      assert.equal(migrate(result.content), result.content);
    }
  });

  it('preserves explicit string-valued number inputs without parsing identifier strings or dropping precision', () => {
    for (const value of ['value="001234567890123456789"', 'value=""', 'value="{{ code }}"', '[value]="\'0007\'"']) {
      const result = inputMigration.migrateTemplate!(
        `<input class="form-control" type="number" ${value} inputmode="tel" (input)="changed($event)" />`
      );
      assert.match(result.content, /\bdfInput\b/);
      assert.ok(result.content.includes(`type="number" ${value} inputmode="tel"`));
      assert.ok(result.content.includes('(input)="changed($event)"'));
      assert.ok(result.standaloneImports?.some((requirement) => requirement.symbolName === 'DfInput'));
      assert.doesNotMatch(result.content, /dfNumberInput|input\.unsupported-/);
      assert.equal(migrate(result.content), result.content);
    }
  });

  it('keeps ambiguous numeric values, custom behavior and incompatible inputmodes native', () => {
    for (const binding of [
      '[value]="amount"',
      '[value]="formattedCode"',
      '[formField]="fields.amount"',
      'integerInput [(ngModel)]="amount"',
      '[(ngModel)]="amount" [class.is-invalid]="invalid"',
      '[formControl]="amountControl" [value]="amountControl.value"',
      'inputmode="tel"',
      '[inputmode]="keyboard"',
      '[attr.inputmode]="\'numeric\'"'
    ]) {
      const template = `<input class="form-control" type="number" ${binding} />`;
      const result = inputMigration.migrateTemplate!(template);
      assert.ok(result.content.includes(template));
      assert.match(result.content, /input\.unsupported-reason/);
      assert.equal(result.standaloneImports?.length ?? 0, 0);
      assert.equal(migrate(result.content), result.content);
    }
  });

  it('migrates numeric input groups, field hints and references without applying a string-only clear recipe', () => {
    const output = migrate(
      '<div class="form-group form-lg"><label class="form-label" for="amount">Amount</label>' +
        '<div class="input-group"><span class="input-group-text">USD</span>' +
        '<input type="number" class="form-control" id="amount" #amountInput [(ngModel)]="amount" ' +
        'aria-describedby="amount-help" (keydown.enter)="amountInput.focus()" />' +
        '<button type="button" class="input-group-text fa-times" (click)="amount.set(\'\')"></button></div>' +
        '<small class="form-text" id="amount-help">Enter an amount</small></div>'
    );
    assert.match(output, /<df-form-field size="lg">/);
    assert.match(output, /<df-label>Amount<\/df-label>/);
    assert.match(output, /<df-input-group>/);
    assert.match(output, /<df-addon-text dfAddonStart>USD<\/df-addon-text>/);
    assert.match(output, /<df-hint id="amount-help">Enter an amount<\/df-hint>/);
    assert.match(output, /\bdfNumberInput\b/);
    assert.match(output, /#amountInput now resolves to DfNumberInput instead of HTMLInputElement/);
    assert.ok(output.includes('(keydown.enter)="amountInput.focus()"'));
    assert.ok(output.includes('(click)="amount.set(\'\')"'));
    assert.match(output, /input\.clear-review/);
    assert.doesNotMatch(output, /<df-input-clear|input\.unsupported-|aria-describedby|dfSize/);
    assert.equal(migrate(output), output);
    const blocked =
      '<div class="input-group"><input class="form-control" type="number" integerInput />' +
      '<span class="input-group-text">Nights</span></div>';
    assert.ok(migrate(blocked).includes(blocked));
    assert.doesNotMatch(migrate(blocked), /df-input-group|dfNumberInput/);
  });

  it('migrates textareas with native sizing, resize styles and translated initial text', () => {
    const output = migrate(
      '<div class="form-lg"><label class="form-label" for="description">Description</label>' +
        '<textarea class="form-control no-resize" id="description" rows="3" [cols]="columns" wrap="soft" ' +
        'style="resize: none" [readOnly]="readonly" i18n="@@description">First &amp; &quot;second&quot;\nThird line</textarea></div>'
    );
    const [textarea] = findTemplateElements(output, (element) => element.name === 'textarea');
    assert.ok(findTextAttribute(textarea, 'dfTextArea'));
    assert.equal(findTextAttribute(textarea, 'value')?.value, 'First & "second"\nThird line');
    assert.equal(findTextAttribute(textarea, 'rows')?.value, '3');
    assert.equal(findTextAttribute(textarea, 'wrap')?.value, 'soft');
    assert.deepEqual(getStaticClassTokens(textarea), ['no-resize']);
    assert.equal(textarea.children.length, 0);
    assert.ok(output.includes('[cols]="columns"'));
    assert.ok(output.includes('style="resize: none" [readonly]="readonly" i18n-value="@@description"'));
    assert.match(output, /<df-form-field size="lg">/);
    assert.match(output, /<df-label>Description<\/df-label>/);
    assert.doesNotMatch(output, /input\.unsupported-|dfInput/);
    assert.equal(migrate(output), output);
  });

  it('preserves textarea interpolation and native-reference consumers with an accurate review TODO', () => {
    for (const newline of ['\n', '\r\n']) {
      const output = migrate(
        '<textarea class="form-control form-control-sm" #descriptionInput (blur)="save(descriptionInput.value)">' +
          `${newline}Hello {{ name }} &amp; welcome.${newline}Next line</textarea>`
      );
      assert.match(output, /dfTextArea dfSize="sm" value="Hello {{ name }} &amp; welcome\.\nNext line"/);
      assert.match(output, /#descriptionInput now resolves to DfTextArea instead of HTMLTextAreaElement/);
      assert.ok(output.includes('(blur)="save(descriptionInput.value)"'));
      assert.equal(migrate(output), output);
    }
    const translated = migrate(
      '<textarea class="form-control" i18n="@@greeting">Hello {{ name // i18n(ph="PERSON") }}</textarea>'
    );
    assert.ok(translated.includes('i18n-value="@@greeting"'));
    assert.ok(translated.includes('value="Hello {{ name // i18n(ph=&quot;PERSON&quot;) }}"'));
    assert.equal(parseTemplate(translated, 'translated-textarea.html').errors, null);
  });

  it('keeps behavior-sensitive textarea content and group composition native', () => {
    for (const template of [
      '<textarea class="form-control" [(ngModel)]="description">Default text</textarea>',
      '<textarea class="form-control" [value]="description">Default text</textarea>',
      '<textarea class="form-control" appAutoSize></textarea>',
      '<textarea class="form-control is-invalid" aria-invalid="true">Invalid</textarea>',
      '<div i18n><textarea class="form-control">Part of the whole translation</textarea></div>',
      '<df-input-group><textarea class="form-control"></textarea></df-input-group>',
      '<div class="input-group"><textarea class="form-control"></textarea><span class="input-group-text">Suffix</span></div>'
    ]) {
      const output = migrate(template);
      assert.match(output, /input\.unsupported-reason/);
      assert.ok(output.includes(template.slice(template.indexOf('<textarea'))));
      assert.doesNotMatch(output, /dfTextArea/);
      assert.equal(migrate(output), output);
    }
  });

  it('never renames a checkbox, radio, file, or display-only label', () => {
    const template = `
      <label class="form-label" for="check">Check</label><input class="form-control" type="checkbox" id="check" />
      <label class="form-label" for="radio">Radio</label><input class="form-control" type="radio" id="radio" />
      <label class="form-label" for="file">File</label><input class="form-control" type="file" id="file" />
      <label class="form-control border-0">Display only</label>
      <df-label>Already migrated</df-label><input dfInput />
    `;
    assert.equal(migrate(template), template);
    assert.equal(inputMigration.countLegacyTemplateUsages(template), 0);
  });

  it('leaves pagination-owned template contents entirely to the pagination migration', () => {
    const content =
      '@if (pages.length) { <div class="form-sm"><label class="form-label" for="page">Page</label>' +
      '<div class="input-group"><input class="form-control" id="page" #pageInput ' +
      '[value]="page" (blur)="selectPage(pageInput.value)" />' +
      '<span class="input-group-text">of {{ pages.length }}</span></div>' +
      '<textarea class="form-control" aria-describedby="page-help">Native text</textarea>' +
      '<span class="form-text" id="page-help">Page help</span></div> }';
    for (const template of [
      `<ng-template ngbPaginationPages let-page let-pages="pages">${content}</ng-template>`,
      `<div *ngbPaginationPages>${content}</div>`
    ]) {
      const result = inputMigration.migrateTemplate!(template);
      assert.equal(result.content, template);
      assert.equal(result.changes, 0);
      assert.equal(result.standaloneImports?.length ?? 0, 0);
      assert.equal(inputMigration.countLegacyTemplateUsages(template), 0);
      const mixed = template + '<ng-template #ordinary><input class="form-control" /></ng-template>';
      const output = migrate(mixed);
      assert.ok(output.includes(template));
      assert.equal(inputMigration.countLegacyTemplateUsages(mixed), 1);
      assert.equal(
        findTemplateElements(output, (element) => element.attributes.some((attribute) => attribute.name === 'dfInput'))
          .length,
        1
      );
      assert.equal(migrate(output), output);
    }
  });

  it('leaves ngbDatepicker inputs and their complete input groups to the datepicker migration', () => {
    for (const directive of ['ngbDatepicker', '[ngbDatepicker]="datepicker"']) {
      const input =
        `<input class="form-control" ${directive} #dateInput ` + '[value]="date" (input)="date = dateInput.value" />';
      for (const template of [
        input,
        `<div class="input-group mb-5">${input}<div class="input-group-append">` +
          '<button class="input-group-text fa-calendar" (click)="toggle()">Calendar</button></div></div>',
        `<div class="input-group">${input}<input class="form-control" />` +
          '<span class="form-text" id="date-help">Date help</span></div>'
      ]) {
        const result = inputMigration.migrateTemplate!(template);
        assert.equal(result.content, template);
        assert.equal(result.changes, 0);
        assert.equal(result.standaloneImports?.length ?? 0, 0);
        assert.equal(inputMigration.countLegacyTemplateUsages(template), 0);
        const mixed = template + '<input class="form-control" id="ordinary" />';
        const output = migrate(mixed);
        assert.ok(output.includes(template));
        assert.equal(inputMigration.countLegacyTemplateUsages(mixed), 1);
        assert.equal(findTemplateElements(output, (element) => !!findTextAttribute(element, 'dfInput')).length, 1);
        assert.equal(migrate(output), output);
      }
    }
  });

  it('leaves all dfDatepickerRange content untouched, including nested groups, hints and textareas', () => {
    const content =
      '<label class="form-label" for="from">From</label>' +
      '<div class="input-group"><input class="form-control" id="from" #fromDate ' +
      '[value]="from" (input)="from = fromDate.value" />' +
      '<div class="input-group-append"><span class="input-group-text fa-calendar"></span></div></div>' +
      '@if (show) { <input class="form-control" aria-describedby="range-help" />' +
      '<span class="form-text" id="range-help">Range help</span> }' +
      '<textarea class="form-control">Range notes</textarea>';
    for (const template of [
      `<div dfDatepickerRange class="form-sm">${content}</div>`,
      `<section [dfDatepickerRange]="range">${content}</section>`,
      `<ng-container dfDatepickerRange>${content}</ng-container>`,
      `<ng-template dfDatepickerRange>${content}</ng-template>`,
      `<section *dfDatepickerRange>${content}</section>`,
      `<div class="input-group"><section dfDatepickerRange>${content}</section></div>`
    ]) {
      const result = inputMigration.migrateTemplate!(template);
      assert.equal(result.content, template);
      assert.equal(result.changes, 0);
      assert.equal(result.standaloneImports?.length ?? 0, 0);
      assert.equal(inputMigration.countLegacyTemplateUsages(template), 0);
      const mixed = template + '<input class="form-control" />';
      const output = migrate(mixed);
      assert.ok(output.includes(template));
      assert.equal(inputMigration.countLegacyTemplateUsages(mixed), 1);
      assert.equal(migrate(output), output);
    }
    const ordinary = migrate(
      '<input class="form-control" title="ngbDatepicker dfDatepickerRange ngbPaginationPages" />'
    );
    assert.match(ordinary, /\bdfInput\b/);
  });

  it('migrates string label associations without requiring a visible or migrated input', () => {
    for (const [labelAttributes, target] of [
      ['for="selection"', '<ng-select labelForId="selection"></ng-select>'],
      ['[attr.for]="selectionId"', '<ng-select [labelForId]="selectionId"></ng-select>'],
      ['for="selection-{{ index }}"', '<ng-select [labelForId]="selectionId"></ng-select>'],
      ['for="selection"', '<select id="selection"><option>Option</option></select>'],
      ['for="selection"', '<input id="selection" type="number" class="form-control" [value]="unknownValue" />'],
      ['[attr.for]="selectionId"', '<input class="form-control" [attr.id]="selectionId" />'],
      ['for="selection"', '']
    ]) {
      const output = migrate(
        `<div class="form-sm mb-5"><label class="form-label" ${labelAttributes} i18n="@@selection">Selection</label>${target}</div>`
      );
      const [label] = findTemplateElements(output, (element) => element.name === 'df-label');
      assert.equal(findTextAttribute(label, 'size')?.value, 'sm');
      assert.ok(output.includes(labelAttributes.replace('[attr.for]', '[for]')));
      assert.ok(output.includes('i18n="@@selection"'));
      assert.ok(output.includes(target));
      assert.doesNotMatch(output, /<df-form-field|\bdfInput\b/);
      assert.equal(parseTemplate(output, 'standalone-label.html').errors, null);
      assert.equal(migrate(output), output);
    }
  });

  it('removes stale association blockers when the label can retain a string for input', () => {
    const output = migrate(
      '<!-- TODO(df-migration input.unsupported-structure): [human] Review before migration. -->\n' +
        '<!-- TODO(df-migration input.unsupported-reason): Not migrated because: label must have one unambiguous native input id/for association. -->\n' +
        '<label class="form-label" for="runtime-control">Selection</label>'
    );
    assert.match(output, /<df-label class="mb-3" for="runtime-control">Selection<\/df-label>/);
    assert.doesNotMatch(output, /input\.unsupported-/);
    assert.equal(migrate(output), output);
  });

  it('does not wrap conditionally missing controls or customized layouts', () => {
    for (const template of [
      '<div><label class="form-label" for="field">Field</label>@if(show) { <input class="form-control" id="field" /> }</div>',
      '<div class="row"><label class="form-label" for="field">Field</label><input class="form-control" id="field" /></div>',
      '<div><label class="form-label" for="field">Field*</label><input class="form-control" id="field" required /></div>',
      '<div #wrapper><label class="form-label" for="field">Field</label><input class="form-control" id="field" /></div>'
    ]) {
      const output = migrate(template);
      assert.match(output, /<df-label/);
      assert.match(output, /dfInput/);
      assert.doesNotMatch(output, /<df-form-field/);
      assert.equal(parseTemplate(output, 'layout.html').errors, null);
    }
  });

  it('normalizes native property and label association bindings without changing expressions', () => {
    const output = migrate(
      `<label class="form-label" [attr.for]="id">Field</label>` +
        `<input class="form-control" [id]="id" [readOnly]="busy &amp;&amp; locked" />`
    );
    assert.match(output, /\[for\]="id"/);
    assert.match(output, /\[readonly\]="busy &amp;&amp; locked"/);
    assert.doesNotMatch(output, /attr\.for|readOnly/);
    assert.equal(parseTemplate(output, 'bindings.html').errors, null);
  });

  it('omits redundant static, bound and interpolated label associations in new form fields', () => {
    for (const [labelAttributes, inputAttributes] of [
      ['for="field" i18n-for="@@field.id"', 'id="field"'],
      ['[for]="fieldId"', '[id]="fieldId"'],
      ['[attr.for]="fieldId"', '[id]="fieldId"'],
      ['for="field-{{item.id}}"', 'id="field-{{ item.id }}"']
    ]) {
      for (const grouped of [false, true]) {
        const input = `<input class="form-control" ${inputAttributes} />`;
        const output = migrate(
          `<div class="mb-5"><label class="form-label" ${labelAttributes} i18n="@@field.label">Field</label>` +
            (grouped ? `<div class="input-group"><span class="input-group-text">@</span>${input}</div>` : input) +
            '</div>'
        );
        assert.match(output, /<df-form-field/);
        const [label] = findTemplateElements(output, (element) => element.name === 'df-label');
        assert.ok(
          ![...label.attributes, ...label.inputs].some((attribute) => ['for', 'i18n-for'].includes(attribute.name))
        );
        assert.ok(output.includes(inputAttributes));
        assert.ok(output.includes('i18n="@@field.label"'));
        assert.equal(parseTemplate(output, 'field.html').errors, null);
        assert.equal(migrate(output), output);
      }
    }
  });

  it('uses automatic associations for matching controls in existing simple form fields', () => {
    for (const control of [
      '<input class="form-control" [id]="fieldId" />',
      '<input dfInput [id]="fieldId" />',
      '<div class="input-group"><input class="form-control" [id]="fieldId" /><span class="input-group-text">Suffix</span></div>',
      '<div class="input-group"><span class="input-group-text fa-search"></span><input class="form-control" [id]="fieldId" /></div>',
      '<df-input-group><span class="fa-search"></span><input dfInput [id]="fieldId" /></df-input-group>',
      '<df-input-group><input dfInput [id]="fieldId" /><df-addon-text dfAddonEnd>Suffix</df-addon-text></df-input-group>'
    ]) {
      const output = migrate(
        '<df-form-field size="sm"><label class="form-label" [attr.for]="fieldId">Field</label>' +
          control +
          '</df-form-field>'
      );
      assert.match(output, /<df-label class="mb-3">Field<\/df-label>/);
      assert.doesNotMatch(output, /\[for\]|\[attr\.for\]/);
      assert.ok(output.includes('[id]="fieldId"'));
      assert.equal(migrate(output), output);
    }
  });

  it('retains explicit associations when a field cannot unambiguously infer the same control', () => {
    for (const body of [
      '<input dfInput id="other" /><input dfInput id="field" />',
      '<app-custom-control></app-custom-control><input dfInput id="field" />',
      '@if (showOther) { <input dfInput id="other" /> }<input dfInput id="field" />',
      '<df-form-field><input dfInput id="other" /></df-form-field><input dfInput id="field" />'
    ]) {
      const output = migrate(
        `<df-form-field><label class="form-label" for="field">Field</label>${body}</df-form-field>`
      );
      assert.match(output, /<df-label class="mb-3" for="field">Field<\/df-label>/);
      assert.equal(migrate(output), output);
    }
  });

  it('does not infer required state from conditional or customized asterisks', () => {
    for (const indicator of [
      '@if (required) { <span class="mandatory-indicator">*</span> }',
      '<span class="mandatory-indicator custom-star">*</span>',
      '<span class="mandatory-indicator" aria-hidden="false">*</span>',
      '<span class="mandatory-indicator" [hidden]="!required">*</span>'
    ]) {
      const output = migrate(
        `<div><label class="form-label" for="field">${indicator}</label>` +
          '<input class="form-control" id="field" required /></div>'
      );
      assert.match(output, /conditional or customized mandatory indicator/);
      assert.ok(output.includes(indicator));
      assert.doesNotMatch(output, /<df-label|<df-form-field/);
    }
  });

  it('removes stale blocker notes after a native-reference dependency has been resolved', () => {
    const output = migrate(
      '<!-- TODO(df-migration input.unsupported-structure): [human] Review before migration. -->\n' +
        '<!-- TODO(df-migration input.unsupported-reason): Not migrated because: template references would resolve to DfInput instead of the native element. -->\n' +
        '<input class="form-control" #nativeInput />'
    );
    assert.match(output, /input\.review/);
    assert.match(output, /input\.native-reference/);
    assert.match(output, /dfInput/);
    assert.doesNotMatch(output, /input\.unsupported-/);
  });

  it('preserves form-level validation behavior instead of replacing its CSS contract', () => {
    const output = migrate('<form class="was-validated"><input class="form-control" required /></form>');
    assert.match(output, /surrounding input group, floating label, inherited size, or validation state/);
    assert.doesNotMatch(output, /dfInput/);
  });

  it('does not convert a floating or literal-star label just because its input already uses dfInput', () => {
    for (const template of [
      '<div class="form-floating"><input dfInput id="field" placeholder="Field" /><label class="form-label" for="field">Field</label></div>',
      '<df-form-field><label class="form-label" for="field">Field*</label><input dfInput id="field" required /></df-form-field>'
    ]) {
      const output = migrate(template);
      assert.match(output, /input\.unsupported-reason/);
      assert.doesNotMatch(output, /<df-label/);
      assert.equal(migrate(output), output);
    }
  });

  it('migrates groups with an already migrated or unclassed control without introducing extra form fields', () => {
    for (const control of ['<input dfInput />', '<input />']) {
      const output = migrate(`<div class="input-group"><span class="input-group-text">@</span>${control}</div>`);
      assert.match(output, /<df-input-group/);
      assert.match(output, /<df-addon-text[^>]*dfAddonStart/);
      assert.match(output, /<input[^>]*dfInput/);
      assert.doesNotMatch(output, /df-form-field|dfInput dfInput/);
      assert.equal(migrate(output), output);
    }
  });

  it('keeps icon-only addons in the default input slot without borders or addon directives', () => {
    for (const icon of [
      '<span class="input-group-text fa-light fa-search"></span>',
      '<i class="input-group-text icon-search" aria-hidden="true"></i>',
      '<span class="input-group-text"><i class="fa-search"></i></span>',
      '<span class="input-group-text fa-search" id="search-icon" aria-hidden="true"><span class="visually-hidden">Search</span></span>',
      '<span class="input-group-text"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M0 0" /></svg></span>',
      '<span class="input-group-text"><df-icon class="fa-search" /></span>'
    ]) {
      for (const prepend of [true, false]) {
        const input = '<input class="form-control" aria-label="Search" />';
        const wrapper = `<div class="input-group-${prepend ? 'prepend' : 'append'}">${icon}</div>`;
        const result = inputMigration.migrateTemplate!(
          `<div class="input-group">${prepend ? wrapper + input : input + wrapper}</div>`
        );
        const output = result.content;
        assert.ok(output.includes(icon.replace(' class="input-group-text"', '').replace('input-group-text ', '')));
        assert.doesNotMatch(output, /input-group-text|input-group-prepend|input-group-append|dfAddon|df-addon-text/);
        assert.ok(result.standaloneImports?.every((requirement) => !requirement.symbolName.startsWith('DfAddon')));
        const group = findTemplateElements(output, (element) => element.name === 'df-input-group')[0];
        const children = group.children.filter((child) => 'name' in child);
        assert.equal(children.length, 2);
        assert.equal(children[prepend ? 0 : 1].name, icon.startsWith('<i ') ? 'i' : 'span');
        assert.equal(parseTemplate(output, 'icons.html').errors, null);
        assert.equal(migrate(output), output);
      }
    }
  });

  it('keeps actual text and mixed icon/text addons as separately bordered segments', () => {
    for (const content of ['USD', '{{ unit }}', '<span class="fa-search"></span> Search']) {
      const output = migrate(
        `<div class="input-group"><span class="input-group-text">${content}</span><input class="form-control" /></div>`
      );
      assert.match(output, /<df-addon-text[^>]*dfAddonStart/);
      assert.ok(output.includes(content));
      assert.equal(migrate(output), output);
    }
  });

  it('preserves styled icon wrappers in the default slot instead of blocking navbar search groups', () => {
    for (const side of ['prepend', 'append']) {
      const icon = `<div class="input-group-${side} text-bg-neutral-alt"><span class="input-group-text fa-light fa-search"></span></div>`;
      const input = '<input class="form-control text-bg-neutral-alt df-input-withicon" aria-label="Search" />';
      const output = migrate(
        `<form class="form-inline"><div class="input-group flex-nowrap">${side === 'prepend' ? icon + input : input + icon}</div></form>`
      );
      assert.match(output, /<df-input-group class="flex-nowrap">/);
      assert.ok(output.includes('<div class="text-bg-neutral-alt"><span class="fa-light fa-search"></span></div>'));
      assert.match(output, /<input class="text-bg-neutral-alt"[^>]*dfInput/);
      assert.doesNotMatch(
        output,
        /input\.unsupported-|df-addon-text|dfAddon|input-group-prepend|input-group-append|input-group-text/
      );
      assert.equal(parseTemplate(output, 'navbar.html').errors, null);
      assert.equal(migrate(output), output);
    }
  });

  it('uses df-input-clear for signal reset recipes while retaining behavior for AI review', () => {
    const handler = "query.set(''); searchInput.focus(); $event.preventDefault()";
    const output = migrate(
      '<div class="input-group"><div class="input-group-prepend"><span class="input-group-text fa-search"></span></div>' +
        '<input class="form-control" #searchInput [formField]="searchForm" />' +
        '<div class="input-group-append" [class.df-is-empty]="query() === \'\'">' +
        `<button class="input-group-text fa-light fa-times" (click)="${handler}">` +
        '<span class="visually-hidden" i18n="@@search.clear">Clear &amp; &quot;search&quot;</span>' +
        '</button></div></div>'
    );
    const [clear] = findTemplateElements(output, (element) => element.name === 'df-input-clear');
    assert.ok(clear);
    assert.equal(findTextAttribute(clear, 'aria-label')?.value, 'Clear & "search"');
    assert.ok(output.includes('i18n-aria-label="@@search.clear"'));
    assert.ok(output.includes(`(click)="${handler}"`));
    assert.ok(output.includes('[class.df-is-empty]="query() === \'\'"'));
    assert.match(output, /input\.native-reference/);
    assert.match(output, /input\.clear-review/);
    assert.match(output, /<span class="fa-search"><\/span>/);
    assert.doesNotMatch(output, /input\.unsupported-|dfAddon|input-group-text|input-group-append|input-group-prepend/);
    assert.equal(parseTemplate(output, 'clear.html').errors, null);
    assert.equal(migrate(output), output);
  });

  it('does not replace custom callbacks or implicit submit behavior with the built-in clear action', () => {
    for (const [handler, type] of [
      ['clear()', 'type="button"'],
      ["query.set(''); notify()", 'type="button"'],
      ["query.set(''); otherInput.focus()", 'type="button"'],
      ["query.set('')", '']
    ]) {
      const output = migrate(
        '<div class="input-group"><input class="form-control" #searchInput />' +
          `<button class="input-group-text fa-times" ${type} (click)="${handler}" aria-label="Clear"></button></div>`
      );
      assert.ok(output.includes(`(click)="${handler}"`));
      assert.match(output, /input\.clear-review/);
      assert.match(output, /<button[^>]*dfButton/);
      assert.doesNotMatch(output, /<df-input-clear/);
      if (!type) {
        assert.match(output, /type="submit"/);
      }
      assert.equal(migrate(output), output);
    }
  });

  it('does not partially migrate groups with missing, conditional, nested, or ambiguous controls', () => {
    for (const body of [
      '<span class="input-group-text">No control</span>',
      '@if (show) { <input class="form-control" /> }',
      '<input class="form-control" /><input class="form-control" />',
      '<div class="input-group"><input class="form-control" /></div>',
      '<input class="form-control" /><select><option>Option</option></select>'
    ]) {
      const output = migrate(`<div class="input-group">${body}</div>`);
      assert.match(output, /input\.unsupported-reason/);
      assert.doesNotMatch(output, /df-input-group|dfInput|dfAddon|df-addon-text/);
      assert.equal(migrate(output), output);
    }
  });

  it('only introduces form fields around the control actually targeted by their label', () => {
    for (const control of [
      '<input class="form-control" id="local" required />',
      '<div class="input-group"><input class="form-control" id="local" required /></div>'
    ]) {
      const output = migrate(
        `<div class="form-group"><label class="form-label" for="other">Other field</label>${control}</div>` +
          '<input class="form-control" id="other" />'
      );
      assert.match(output, /<df-label[^>]*for="other"/);
      assert.doesNotMatch(output, /<df-form-field/);
    }
    const output = migrate(
      '<df-form-field><label class="form-label" for="other">Other field</label><input dfInput id="local" /></df-form-field>' +
        '<input dfInput id="other" />'
    );
    assert.match(output, /outside its enclosing form field/);
    assert.doesNotMatch(output, /<df-label/);
  });

  it('keeps labels native when an existing field cannot safely supply their control state', () => {
    for (const control of [
      '<ng-select labelForId="field"></ng-select>',
      '<select id="field"><option>Option</option></select>',
      '<input type="number" class="form-control" id="field" [value]="unknownValue" />',
      '<input dfInput id="other" />'
    ]) {
      const output = migrate(
        `<df-form-field><label class="form-label" for="field">Field</label>${control}</df-form-field>`
      );
      assert.match(output, /enclosing form field requires a known migrated control/);
      assert.match(output, /<label class="form-label" for="field">Field<\/label>/);
      assert.ok(output.includes(control));
      assert.doesNotMatch(output, /<df-label/);
      assert.equal(migrate(output), output);
    }
  });

  it('removes stale group blockers once an addon reference has been resolved', () => {
    const blocked = migrate(
      '<div class="input-group"><input class="form-control" /><span class="input-group-text" #nativeAddon>Suffix</span></div>'
    );
    const output = migrate(blocked.replace(' #nativeAddon', ''));
    assert.match(output, /<df-input-group/);
    assert.match(output, /input\.review/);
    assert.doesNotMatch(output, /input\.unsupported-/);
    assert.equal(migrate(output), output);
  });

  it('maps static small and large form scopes onto new form fields instead of duplicating inherited sizes', () => {
    for (const size of ['sm', 'lg']) {
      const output = migrate(
        `<div class="form-group form-${size} mb-3"><label class="form-label" for="field">Field</label>` +
          '<input class="form-control" id="field" /></div>'
      );
      const [field] = findTemplateElements(output, (element) => element.name === 'df-form-field');
      assert.equal(findTextAttribute(field, 'size')?.value, size);
      assert.deepEqual(getStaticClassTokens(field), ['mb-3']);
      const [label] = findTemplateElements(output, (element) => element.name === 'df-label');
      const [input] = findTemplateElements(output, (element) => element.name === 'input');
      assert.equal(findTextAttribute(label, 'size'), undefined);
      assert.equal(findTextAttribute(input, 'dfSize'), undefined);
      assert.equal(migrate(output), output);
    }
  });

  it('sizes labels and inputs independently when a field cannot be introduced and preserves native width', () => {
    for (const size of ['sm', 'lg']) {
      const output = migrate(
        `<section class="form-${size}"><div class="row"><label class="form-label" for="field">Field</label>` +
          '<input class="form-control" id="field" size="40" /></div></section>'
      );
      const [label] = findTemplateElements(output, (element) => element.name === 'df-label');
      const [input] = findTemplateElements(output, (element) => element.name === 'input');
      assert.equal(findTextAttribute(label, 'size')?.value, size);
      assert.equal(findTextAttribute(input, 'dfSize')?.value, size);
      assert.equal(findTextAttribute(input, 'size')?.value, '40');
      assert.doesNotMatch(output, /<df-form-field/);
      assert.equal(migrate(output), output);
    }
  });

  it('lets groups inherit a migrated field size or receive a standalone size, including their converted buttons', () => {
    for (const size of ['sm', 'lg']) {
      for (const withLabel of [true, false]) {
        const output = migrate(
          `<section class="form-${size}"><div>` +
            (withLabel ? '<label class="form-label" for="field">Field</label>' : '') +
            '<div class="input-group"><input class="form-control" id="field" />' +
            '<button class="input-group-text" type="button">Action</button></div></div></section>'
        );
        const [group] = findTemplateElements(output, (element) => element.name === 'df-input-group');
        assert.equal(findTextAttribute(group, 'size')?.value, withLabel ? undefined : size);
        const [button] = findTemplateElements(output, (element) => element.name === 'button');
        assert.equal(findTextAttribute(button, 'size')?.value, size);
        const [input] = findTemplateElements(output, (element) => element.name === 'input');
        assert.equal(findTextAttribute(input, 'dfSize'), undefined);
        if (withLabel) {
          const [field] = findTemplateElements(output, (element) => element.name === 'df-form-field');
          assert.equal(findTextAttribute(field, 'size')?.value, size);
        }
        assert.equal(migrate(output), output);
      }
    }
  });

  it('does not guess dynamic or conflicting legacy form sizes', () => {
    for (const template of [
      '<div [class.form-sm]="compact"><input class="form-control" /></div>',
      '<div [ngClass]="{ \'form-lg\': large }"><input class="form-control" /></div>',
      '<div class="form-sm"><div class="form-lg"><input class="form-control" /></div></div>',
      '<div class="form-sm"><input class="form-control form-control-lg" /></div>',
      '<div class="form-sm"><div class="input-group input-group-lg"><input class="form-control" /></div></div>'
    ]) {
      const output = migrate(template);
      assert.match(output, /input\.unsupported-reason/);
      assert.doesNotMatch(output, /\bdfInput\b|<df-form-field|<df-input-group/);
      assert.equal(migrate(output), output);
    }
  });

  it('does not treat non-rendered containers or a control itself as an inherited size scope', () => {
    for (const template of [
      '<ng-container class="form-sm"><input class="form-control" /></ng-container>',
      '<input class="form-control form-sm" />'
    ]) {
      const output = migrate(template);
      assert.match(output, /dfInput/);
      assert.doesNotMatch(output, /dfSize/);
    }
  });

  it('migrates associated plain help text into field hints without duplicating description IDs', () => {
    const output = migrate(
      '<div class="mb-5 form-sm"><label class="form-label" for="account">Account</label>' +
        '<input class="form-control" id="account" aria-describedby="policy help extra" />' +
        '<span class="form-text text-muted" id="help" i18n="@@help">Help</span>' +
        '<div class="form-text" id="extra">{{ extraHelp }}</div></div>'
    );
    const [field] = findTemplateElements(output, (element) => element.name === 'df-form-field');
    assert.equal(findTextAttribute(field, 'size')?.value, 'sm');
    const hints = findTemplateElements(output, (element) => element.name === 'df-hint');
    assert.deepEqual(
      hints.map((hint) => findTextAttribute(hint, 'id')?.value),
      ['help', 'extra']
    );
    assert.deepEqual(getStaticClassTokens(hints[0]), ['text-muted']);
    assert.match(output, /i18n="@@help"/);
    assert.match(output, /{{ extraHelp }}/);
    const [input] = findTemplateElements(output, (element) => element.name === 'input');
    assert.equal(findTextAttribute(input, 'aria-describedby')?.value, 'policy');
    assert.equal(migrate(output), output);
  });

  it('migrates root and inline hints while retaining explicit descriptions and layout', () => {
    for (const tag of ['div', 'span', 'small', 'p']) {
      for (const wrapper of ['', 'form']) {
        const output = migrate(
          (wrapper ? `<${wrapper}>` : '') +
            '<label class="form-label" for="account">Account</label>' +
            '<input class="form-control mx-sm-3 d-inline w-auto" id="account" aria-describedby="help policy" />' +
            `<${tag} class="form-text d-inline text-muted mt-0" id="help" i18n="@@help">Help {{ suffix }}</${tag}>` +
            (wrapper ? `</${wrapper}>` : '')
        );
        assert.match(
          output,
          /<df-hint class="d-inline text-muted mt-0" id="help" i18n="@@help">Help {{ suffix }}<\/df-hint>/
        );
        assert.ok(output.includes('aria-describedby="help policy"'));
        assert.ok(output.includes('class="mx-sm-3 d-inline w-auto"'));
        assert.doesNotMatch(output, /<df-form-field|input\.unsupported-/);
        assert.equal(parseTemplate(output, 'standalone-hint.html').errors, null);
        assert.equal(migrate(output), output);
      }
    }
  });

  it('migrates hints for existing controls and simple fields without duplicating their descriptions', () => {
    for (const control of ['<input dfInput', '<textarea dfTextArea']) {
      const input = `${control} aria-describedby="policy help"${control.includes('textarea') ? '></textarea>' : ' />'}`;
      const hint = '<span class="form-text" id="help">Help</span>';
      const standalone = migrate(input + hint);
      assert.match(standalone, /<df-hint id="help">Help<\/df-hint>/);
      assert.ok(standalone.includes('aria-describedby="policy help"'));
      const field = migrate(`<df-form-field><df-label>Label</df-label>${input}${hint}</df-form-field>`);
      assert.match(field, /<df-hint id="help">Help<\/df-hint>/);
      assert.ok(field.includes('aria-describedby="policy"'));
      assert.equal(migrate(field), field);
    }
  });

  it('keeps description ordering when a hint can migrate without introducing a field', () => {
    const output = migrate(
      '<div><label class="form-label" for="account">Account</label>' +
        '<input class="form-control" id="account" aria-describedby="help policy" />' +
        '<span class="form-text" id="help">Help</span></div>'
    );
    assert.match(output, /<df-hint id="help">Help<\/df-hint>/);
    assert.ok(output.includes('aria-describedby="help policy"'));
    assert.doesNotMatch(output, /<df-form-field/);
    assert.equal(migrate(output), output);
  });

  it('does not project unassociated, conditional, dynamic or behaviorful help as field hints', () => {
    for (const [description, help] of [
      ['aria-describedby="help"', '<span class="form-text" id="different">Help</span>'],
      ['[aria-describedby]="helpId"', '<span class="form-text" id="help">Help</span>'],
      ['aria-describedby="help"', '@if (show) { <span class="form-text" id="help">Help</span> }'],
      ['aria-describedby="help"', '<span class="form-text" id="help" #nativeHint>Help</span>'],
      ['aria-describedby="help"', '<span class="form-text" id="help" (click)="showHelp()">Help</span>'],
      ['aria-describedby="help"', '<span class="form-text" id="help"><a href="/help">Help</a></span>'],
      ['aria-describedby="help"', '<span class="form-text" id="help">First</span><span id="help">Duplicate</span>']
    ]) {
      const output = migrate(
        '<div><label class="form-label" for="account">Account</label>' +
          `<input class="form-control" id="account" ${description} />${help}</div>`
      );
      assert.match(output, /\bdfInput\b/);
      assert.ok(output.includes(description));
      assert.ok(output.includes(help));
      assert.doesNotMatch(output, /<df-form-field|<df-hint/);
      assert.equal(migrate(output), output);
    }
  });

  it('preserves escaped description IDs when retaining non-hint descriptions', () => {
    for (const quote of ['"', "'"]) {
      const output = migrate(
        '<div><label class="form-label" for="account">Account</label>' +
          `<input class="form-control" id="account" aria-describedby=${quote}policy&quot;&#39;&amp; help${quote} />` +
          '<span class="form-text" id="help">Help</span></div>'
      );
      assert.equal(parseTemplate(output, 'hints.html').errors, null);
      const [input] = findTemplateElements(output, (element) => element.name === 'input');
      assert.equal(findTextAttribute(input, 'aria-describedby')?.value, 'policy"\'&');
      assert.match(output, /<df-hint/);
      assert.equal(migrate(output), output);
    }
  });

  it('projects paired DF dropdown toggles and menus to the same side without changing their APIs', () => {
    for (const prefix of [true, false]) {
      const input = '<input class="form-control" />';
      const dropdown =
        '<button [dfDropdownToggle]="menu" appearance="outline">Choose</button>' +
        '<df-dropdown #menu (openedChange)="record($event)">' +
        '@for (action of actions; track action) { <button dfDropdownItem>{{ action }}</button> }</df-dropdown>';
      const output = migrate(`<div class="input-group">${prefix ? dropdown + input : input + dropdown}</div>`);
      assert.match(output, /<df-input-group/);
      for (const element of findTemplateElements(
        output,
        (element) => element.name === 'df-dropdown' || element.inputs.some((input) => input.name === 'dfDropdownToggle')
      )) {
        assert.ok(findTextAttribute(element, prefix ? 'dfAddonStart' : 'dfAddonEnd'));
      }
      for (const preserved of [
        '[dfDropdownToggle]="menu"',
        '#menu',
        '(openedChange)="record($event)"',
        '@for (action of actions; track action)',
        '<button dfDropdownItem>{{ action }}</button>'
      ]) {
        assert.ok(output.includes(preserved), preserved);
      }
      assert.doesNotMatch(output, /\bdfButton\b/);
      assert.equal(migrate(output), output);
    }
  });

  it('leaves unpaired or cross-side dropdown groups atomic for review', () => {
    for (const content of [
      '<df-dropdown #menu></df-dropdown><input class="form-control" />',
      '<button [dfDropdownToggle]="other">Choose</button><df-dropdown #menu></df-dropdown><input class="form-control" />',
      '<button [dfDropdownToggle]="menu">Choose</button><input class="form-control" /><df-dropdown #menu></df-dropdown>',
      '@if (show) { <button [dfDropdownToggle]="menu">Choose</button> }<df-dropdown #menu></df-dropdown><input class="form-control" />'
    ]) {
      const output = migrate(`<div class="input-group">${content}</div>`);
      assert.match(output, /unsupported input-group addon "df-dropdown"/);
      assert.ok(output.includes(content));
      assert.doesNotMatch(output, /<df-input-group|\bdfInput\b/);
      assert.equal(migrate(output), output);
    }
  });

  it('keeps plaintext and duplicate-class inputs native with specific diagnostics', () => {
    for (const attributes of [
      'class="form-control-plaintext"',
      'class="form-control form-control-plaintext"',
      'class="form-control" class="form-control-plaintext"',
      'class="form-control" class="custom-input"'
    ]) {
      const template =
        '<div><label class="form-label" for="plain">Readonly</label>' +
        `<input ${attributes} id="plain" readonly value="Plain text" /></div>`;
      const output = migrate(template);
      assert.match(output, /plaintext styling needs review|duplicate class attributes/);
      assert.ok(output.includes(template.slice(template.indexOf('<input'))));
      assert.match(output, /<df-label class="mb-3" for="plain">Readonly<\/df-label>/);
      assert.doesNotMatch(output, /dfInput|<df-form-field/);
      assert.equal(migrate(output), output);
    }
  });
});

describe('migrate-input schematic', () => {
  const runner = new SchematicTestRunner('schematics', require.resolve('../../collection.json'));
  let context: ComponentMigrationTestContext;

  beforeEach(() => {
    context = setupComponentMigrationTest(runner, __dirname);
  });
  afterEach(() => {
    cleanupComponentMigrationTest(context);
  });

  async function migrate() {
    await runner.runSchematic('migrate-input', { project: 'app' }, context.tree);
  }

  it('matches application-derived golden cases and emits parseable templates', async () => {
    await migrate();
    for (const file of readdirSync(join(__dirname, 'test-cases/output'))) {
      expectTestCaseOutputFile(context.tree, __dirname, file);
      if (file.endsWith('.html')) {
        assert.equal(parseTemplate(context.tree.readContent(`/${file}`), file).errors, null);
      }
    }
    assert.match(context.tree.readContent('/.df-migration/input/guide.md'), /# Label and Basic Input Migration Guide/);
  });

  it('does not edit pagination-owned inputs or add their imports and TODOs', async () => {
    const before = context.tree.readContent('/pagination-owned.component.ts');
    await migrate();
    assert.equal(context.tree.readContent('/pagination-owned.component.ts'), before);
  });

  it('does not edit datepicker-owned templates or add their imports and TODOs', async () => {
    const before = context.tree.readContent('/datepicker-owned.component.ts');
    await migrate();
    assert.equal(context.tree.readContent('/datepicker-owned.component.ts'), before);
  });

  it('preserves forms, native events and metadata while mapping label/control sizes and required indicators', async () => {
    await migrate();
    const output = context.tree.readContent('/basic-input.component.ts');
    assert.match(output, /DfInput/);
    assert.match(output, /DfFormField, DfLabel/);
    for (const attribute of [
      'formControlName="username"',
      'i18n="@@form.username"',
      'i18n-placeholder="@@form.username.placeholder"',
      '(input)="record($event)"',
      '(change)="record($event)"',
      '(blur)="record($event)"',
      '[(ngModel)]="query"',
      'name="search"',
      '[ngModelOptions]="{ standalone: true, updateOn: \'blur\' }"',
      '[formField]="fields.email"',
      '[value]="query"',
      'value="Static text"'
    ]) {
      assert.ok(output.includes(attribute), attribute);
    }
    assert.match(output, /class="custom-input"[^>]*dfInput dfSize="sm"/);
    assert.match(output, /<df-label required>Password<\/df-label>/);
    assert.match(output, /\[readonly\]="readonly"/);
    assert.doesNotMatch(output, /mandatory-indicator|class="form-control/);
  });

  it('preserves horizontal grids, literal stars, control flow and already migrated fields', async () => {
    await migrate();
    const layout = context.tree.readContent('/layout-input.component.ts');
    assert.match(layout, /<div class="form-group row mb-5">/);
    assert.match(
      layout,
      /class="col-sm-3 col-form-label col-form-label-sm d-inline-block" \[for\]="controlId"[^>]*size="sm"/
    );
    assert.match(layout, /TODO\(df-migration input\.label-layout\): \[human\]/);
    assert.match(layout, /<div class="mb-5">\s*<!--[\s\S]*?<df-label class="mb-3" for="literal-star">/);
    assert.match(layout, /Keep the app's annotation/);
    assert.match(layout, /@for \(item of items; track item.id\)/);
    assert.match(layout, /<df-form-field class="mb-3">/);
    const mixed = context.tree.readContent('/mixed-input.component.ts');
    const mixedTemplate = /template: `([\s\S]*?)`/.exec(mixed)![1];
    assert.equal(findTemplateElements(mixedTemplate, (element) => element.name === 'df-form-field').length, 2);
    assert.doesNotMatch(mixed, /DfInput, DfInput|<df-form-field>\s*<df-form-field>/);
  });

  it('keeps unsafe app patterns native with specific diagnostics and leaves unrelated controls untouched', async () => {
    await migrate();
    const output = context.tree.readContent('/skipped-input.component.ts');
    for (const reason of [
      'appNumberValidator',
      'dynamic input type',
      'dynamic classes',
      'component-owned attributes',
      'control-managed state',
      'literal false string',
      'competing value',
      'surrounding input group'
    ]) {
      assert.ok(output.includes(reason), reason);
    }
    assert.match(output, /input\.native-reference/);
    const template = /template: `([\s\S]*?)`/.exec(output)![1];
    const migratedInputs = findTemplateElements(template, (element) =>
      element.attributes.some((attribute) => attribute.name === 'dfInput')
    );
    assert.equal(migratedInputs.length, 1);
    assert.equal(findTextAttribute(migratedInputs[0], 'id')?.value, 'native-search');
    assert.match(output, /<label class="form-label" for="file">File<\/label>/);
    assert.match(output, /<label class="form-control border-0">Display only<\/label>/);
    const labels = context.tree.readContent('/skipped-label.component.ts');
    assert.match(labels, /unsupported binding or directive "prefixId"/);
    assert.match(labels, /non-empty for association/);
    assert.match(labels, /duplicate id\/for targets/);
    assert.match(labels, /conditional or customized mandatory indicator/);
    assert.match(labels, /<df-label class="mb-3" for="missing">Missing target<\/df-label>/);
    assert.doesNotMatch(labels, /prefixConfigService/);
  });

  it('adds imports to the declaring NgModule and flags legacy stylesheet selectors without rewriting them', async () => {
    await migrate();
    const moduleImports = /imports: \[([^\]]*)\]/.exec(context.tree.readContent('/external-input.module.ts'))![1];
    for (const symbol of [
      'ReactiveFormsModule',
      'DfAddonEnd',
      'DfButton',
      'DfFormField',
      'DfHint',
      'DfInput',
      'DfInputGroup',
      'DfLabel',
      'DfTextArea'
    ]) {
      assert.ok(
        moduleImports
          .split(',')
          .map((name) => name.trim())
          .includes(symbol),
        symbol
      );
    }
    assert.doesNotMatch(context.tree.readContent('/external-input.component.ts'), /imports:/);
    const styles = context.tree.readContent('/external-input.component.scss');
    assert.match(styles, /TODO\(df-migration input\.style\): \[human\]/);
    assert.match(styles, /\.field > label,\n\.form-control:focus/);
    assert.match(styles, /\.form-text \{\n {2}margin-bottom: 0;\n\}/);
    assert.match(styles, /\.unrelated \{\n {2}display: block;\n\}/);
  });

  it('migrates app-derived group addons while preserving custom clear actions, labels, events and submit semantics', async () => {
    await migrate();
    const output = context.tree.readContent('/group-input.component.ts');
    for (const preserved of [
      '(click)="clear()"',
      '(click)="search($event)"',
      '(keyup.enter)="search($event)"',
      '(change)="update($event, i)"',
      '@if (query)',
      '@for (value of values; track $index; let i = $index)',
      'i18n="@@clear.search"',
      'aria-describedby="currency-prefix unit-suffix"',
      'id="currency-prefix"',
      'id="unit-suffix"',
      '#nativeButton (click)="nativeButton.focus()"',
      'this.clearCalls++'
    ]) {
      assert.ok(output.includes(preserved), preserved);
    }
    assert.match(output, /<df-input-group[^>]*size="sm"/);
    assert.match(output, /<df-input-group[^>]*size="lg"/);
    assert.match(output, /<button[^>]*dfAddonEnd dfButton[^>]*type="submit"[^>]*size="sm"/);
    assert.match(output, /<span class="fa-light fa-search" aria-hidden="true"><\/span>/);
    assert.match(output, /<df-addon-text[^>]*dfAddonStart/);
    assert.match(output, /<df-addon-text[^>]*dfAddonEnd/);
    assert.match(output, /<df-label class="d-inline-block">Unclassed input<\/df-label>/);
    assert.doesNotMatch(
      output,
      /input-group-prepend|input-group-append|input-group-text|df-input-withicon|<df-input-clear/
    );
  });

  it('migrates reference-only groups while keeping other unsafe groups native with actionable diagnostics', async () => {
    await migrate();
    const output = context.tree.readContent('/skipped-group.component.ts');
    for (const reason of [
      'external validation',
      'addon wrapper has behavior',
      'exactly one unconditional direct input',
      'single root for Angular named-slot projection',
      'converted addon references'
    ]) {
      assert.ok(output.includes(reason), reason);
    }
    assert.ok(output.includes('(click)="clear()"'));
    assert.ok(output.includes('id="keep-wrapper"'));
    const template = /template: `([\s\S]*?)`/.exec(output)![1];
    assert.equal(findTemplateElements(template, (element) => element.name === 'df-input-group').length, 2);
    assert.match(output, /input\.native-reference/);
    assert.ok(output.includes('#nativeInput (keyup.enter)="nativeInput.blur()"'));
    assert.match(output, /<df-addon-text dfAddonEnd>%<\/df-addon-text>/);
    assert.doesNotMatch(output, /\bdfButton\b/);
  });

  it('migrates portal help and dropdown examples while retaining review-only demo behavior', async () => {
    await migrate();
    const fields = context.tree.readContent('/portal-input.component.ts');
    assert.match(fields, /\bDfHint\b/);
    const template = /template: `([\s\S]*?)`/.exec(fields)![1];
    assert.equal(parseTemplate(template, 'portal-input.html').errors, null);
    assert.equal(findTemplateElements(template, (element) => element.name === 'df-hint').length, 6);
    for (const [id, description] of [
      ['portal-last-name', undefined],
      ['portal-password', 'portal-policy'],
      ['portal-account', 'portal-account-prefix'],
      ['portal-inline', 'portal-inline-help'],
      ['portal-root-account', 'portal-root-help']
    ]) {
      const [input] = findTemplateElements(
        template,
        (element) => element.name === 'input' && findTextAttribute(element, 'id')?.value === id
      );
      assert.equal(findTextAttribute(input, 'aria-describedby')?.value, description);
    }
    for (const preserved of [
      '[formField]="fields.lastName"',
      '[disabled]="disabled()"',
      'i18n="@@lastName.help"',
      '<span class="fa-light fa-search"></span>',
      '<div class="text-bg-neutral-alt">',
      '<df-input-group class="flex-nowrap">',
      'class="col-sm-10"',
      '<label class="form-check-label" for="portal-checkbox">'
    ]) {
      assert.ok(fields.includes(preserved), preserved);
    }
    const dropdowns = context.tree.readContent('/portal-dropdown.component.ts');
    assert.match(dropdowns, /<df-dropdown #prefixMenu[^>]*dfAddonStart/);
    assert.match(dropdowns, /<df-dropdown #suffixMenu[^>]*dfAddonEnd/);
    assert.ok(dropdowns.includes('(click)="select(label)"'));
    assert.doesNotMatch(dropdowns, /\bdfButton\b|input\.unsupported/);
    const skipped = context.tree.readContent('/portal-skipped.component.ts');
    for (const preserved of [
      'class="form-control" class="form-control-plaintext"',
      '(click)="query.set(\'\'); searchInput.focus(); $event.preventDefault()"',
      '[class.df-is-empty]="query() === \'\'"',
      'ngbDatepicker #datePicker="ngbDatepicker"',
      'class="form-control df-selectno-arrow w-50"',
      'class="form-control is-invalid"',
      'aria-invalid="true"',
      'class="invalid-feedback"'
    ]) {
      assert.ok(skipped.includes(preserved), preserved);
    }
    assert.match(skipped, /duplicate class attributes/);
    assert.match(skipped, /plaintext styling needs review/);
    assert.match(skipped, /<df-label for="portal-badges" class="mb-3">Label<\/df-label>/);
    assert.match(skipped, /input\.native-reference/);
    assert.match(skipped, /input\.clear-review/);
    assert.match(skipped, /<df-input-clear/);
    assert.doesNotMatch(skipped, /<df-form-field/);
  });

  it('migrates portal clear recipes and imports the clear component without discarding custom actions', async () => {
    await migrate();
    const output = context.tree.readContent('/clear-input.component.ts');
    const template = /template: `([\s\S]*?)`/.exec(output)![1];
    assert.equal(findTemplateElements(template, (element) => element.name === 'df-input-clear').length, 3);
    assert.match(output, /\bDfInputClear\b/);
    assert.match(output, /aria-label="Clear search" i18n-aria-label="@@clear.search"/);
    assert.match(output, /<df-form-field size="sm"/);
    assert.ok(output.includes('#searchInput'));
    assert.ok(output.includes('(click)="query.set(\'\'); searchInput.focus(); $event.preventDefault()"'));
    assert.ok(output.includes('[class.df-is-empty]="query() === \'\'"'));
    assert.ok(output.includes('(click)="clear()"'));
    assert.ok(output.includes('this.clearCalls++'));
    assert.ok(output.includes('[aria-label]="clearLabel"'));
    assert.doesNotMatch(output, /\[attr\.aria-label\]/);
    assert.doesNotMatch(output, /input\.unsupported-/);
  });

  it('migrates portal textareas, forms bindings and initial values with the proper imports', async () => {
    await migrate();
    const output = context.tree.readContent('/textarea-input.component.ts');
    assert.match(output, /\bDfTextArea\b/);
    assert.match(output, /\bDfHint\b/);
    for (const preserved of [
      '[(ngModel)]="description"',
      'name="description"',
      '[ngModelOptions]="{ standalone: true }"',
      '[formControl]="control"',
      '[formField]="fields.description"',
      '(input)="record($event)"',
      '(change)="record($event)"',
      '(blur)="record($event)"',
      '[rows]="rows" cols="40" wrap="soft"',
      'style="resize: none"',
      'value="Disabled multiline"',
      'i18n-value="@@readonly.description"',
      'value="Readonly &amp; &quot;translated&quot; multiline"',
      'textarea content competes with a value or form binding',
      'input group requires exactly one unconditional direct input'
    ]) {
      assert.ok(output.includes(preserved), preserved);
    }
    const template = /template: `([\s\S]*?)`/.exec(output)![1];
    assert.equal(findTemplateElements(template, (element) => element.name === 'df-hint').length, 2);
    assert.equal(findTemplateElements(template, (element) => !!findTextAttribute(element, 'dfTextArea')).length, 10);
    assert.doesNotMatch(output, /textarea migration is outside/);
  });

  it('imports hints when only help text for an existing input needs migrating', async () => {
    context.tree.overwrite(
      '/mixed-input.component.ts',
      `
      import { Component } from '@angular/core';
      import { DfInput } from '@design-factory/angular/input';
      @Component({
        imports: [DfInput],
        template: '<input dfInput aria-describedby="help" /><span class="form-text" id="help">Help</span>'
      })
      export class HintOnlyComponent {}
    `
    );
    await migrate();
    const output = context.tree.readContent('/mixed-input.component.ts');
    assert.match(output, /import \{ DfHint \} from '@design-factory\/angular\/form-field'/);
    assert.match(output, /<df-hint id="help">Help<\/df-hint>/);
    assert.ok(output.includes('aria-describedby="help"'));
  });

  it('migrates portal-style ng-select labels without changing their controls or adding fields', async () => {
    await migrate();
    const output = context.tree.readContent('/standalone-label.component.ts');
    assert.match(output, /import \{ DfLabel \} from '@design-factory\/angular\/form-field'/);
    assert.match(output, /<df-label for="tag-selector" class="mb-3" i18n="@@tags.label">Tags<\/df-label>/);
    assert.match(output, /<df-label class="mb-3" \[for\]="selectionId" size="sm">Small selection<\/df-label>/);
    assert.match(output, /<df-label class="mb-3" for="selection-{{ index }}" size="lg">Large selection<\/df-label>/);
    assert.match(output, /<df-label for="native-selection" class="d-inline-block">Native selection<\/df-label>/);
    assert.match(output, /<df-label class="mb-3" \[for\]="externalId">Runtime-rendered control<\/df-label>/);
    for (const preserved of [
      'labelForId="tag-selector"',
      '[(ngModel)]="selected"',
      '[labelForId]="selectionId"',
      '[labelForId]="\'selection-\' + index"',
      '[readonly]="true"',
      '[disabled]="true"',
      '(click)="clear(item)"'
    ]) {
      assert.ok(output.includes(preserved), preserved);
    }
    assert.doesNotMatch(output, /<df-form-field|\bdfInput\b|input\.unsupported-/);
  });

  it('scans without writing files or reporting other migrations', async () => {
    const before = new Map(context.tree.files.map((file) => [file, context.tree.readContent(file)]));
    await runner.runSchematic('migrate-input', { project: 'app', scan: true }, context.tree);
    const count = context.logs.find((message) => /^input: \d+ usages$/.test(message));
    assert.ok(count);
    assert.notEqual(count, 'input: 0 usages');
    assert.ok(!context.logs.some((message) => message.startsWith('checkbox:')));
    assert.deepEqual(new Map(context.tree.files.map((file) => [file, context.tree.readContent(file)])), before);
    await runner.runSchematic('component-migration', { project: 'app' }, context.tree);
    assert.ok(context.logs.includes(count));
  });

  it('reports indirect imports instead of inventing an imports array', async () => {
    context.tree.overwrite(
      '/basic-input.component.ts',
      `
      import { Component } from '@angular/core';
      const INDIRECT_IMPORTS = [];
      @Component({ imports: INDIRECT_IMPORTS, template: '<input class="form-control" />' })
      export class IndirectInputComponent {}
    `
    );
    await migrate();
    const output = context.tree.readContent('/basic-input.component.ts');
    assert.match(output, /TODO\(df-migration input\.indirect-component-imports\)/);
    assert.match(output, /imports: INDIRECT_IMPORTS/);
  });

  it('does not duplicate imports, wrappers, style notes or template TODOs on subsequent runs', async () => {
    await expectSchematicIdempotent(runner, 'migrate-input', context);
  });
});
