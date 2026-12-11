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
import { placeholderMigration } from './migration';

function migrate(template: string): string {
  const result = placeholderMigration.migrateTemplate!(template);
  assert.equal(parseTemplate(result.content, 'test.html').errors, null, result.content);
  return result.content;
}

describe('placeholder template migration', () => {
  it('only counts loading placeholder classes, including dynamic candidates and wrappers', () => {
    assert.equal(
      placeholderMigration.countLegacyTemplateUsages(`
      <input placeholder="Name" />
      @defer { <p>Content</p> } @placeholder { <p>Loading</p> }
      <span class="search-placeholder"></span>
      <df-skeleton />
      <div class="placeholder-glow"><span class="placeholder col-6"></span></div>
      <span [class.placeholder]="loading"></span>
      <span [ngClass]="{ placeholder: loading }"></span>
    `),
      4
    );
  });

  it('preserves grid classes while mapping width utilities, inline sizes and text height modifiers', () => {
    const output = migrate(`
      <span class="placeholder col-7 placeholder-lg mb-2"></span>
      <span class="placeholder w-75"></span>
      <span class="placeholder col-6" style="width:81px; height:31px; margin: 2px"></span>
      <div class="placeholder col-12 w-50" style="width:80px"></div>
      <span class="placeholder placeholder-xs"></span>
      <span class="placeholder h-100 w-100"></span>
    `);
    assert.match(output, /class="col-7 mb-2" height="1\.2em" \[animated\]="false" \/>/);
    assert.match(output, /width="75%"/);
    assert.match(output, /style="margin: 2px" variant="rectangle" width="81px" height="31px"/);
    assert.match(output, /<df-skeleton class="col-12" width="50%"/);
    assert.match(output, /height="0\.6em"/);
    assert.match(output, /variant="rectangle" height="100%"/);
    assert.ok(!output.includes('class="placeholder'));
  });

  it('preserves static grid classes, including responsive and automatic columns, without width inputs or sizing TODOs', () => {
    for (const classes of [
      'col-1',
      'col-6',
      'col-12',
      'col-6 col-md-4',
      'col col-lg-auto',
      'col-sm col-xl-3',
      'col-auto'
    ]) {
      const output = migrate(`<span class="placeholder ${classes}"></span>`);
      assert.ok(output.includes(`<df-skeleton class="${classes}" [animated]="false" />`), output);
      assert.doesNotMatch(output, /\bwidth=|placeholder\.(?:sizing|custom-styles)/);
    }
  });

  it('preserves explicit full widths that override grid classes', () => {
    for (const template of [
      '<span class="placeholder col-6 w-100"></span>',
      '<span class="placeholder col-6" style="width: 100%"></span>',
      '<span class="placeholder col-md-4 w-100"></span>'
    ]) {
      const output = migrate(template);
      assert.match(output, /class="col-(?:6|md-4)" width="100%"/);
      assert.doesNotMatch(output, /placeholder\.(?:sizing|custom-styles)/);
    }
  });

  it('maps explicit circles and pills, preserving sizes without guessing custom CSS shapes', () => {
    const output = migrate(`
      <span class="placeholder rounded-circle" style="width:12px; height:12px"></span>
      <div class="placeholder rounded-pill col-2 ms-3"></div>
      <span class="placeholder sk-logo"></span>
    `);
    assert.match(output, /variant="circle" width="12px" height="12px"/);
    assert.match(output, /class="col-2 ms-3" variant="button" \[animated\]="false"/);
    assert.match(output, /placeholder\.custom-styles\): \[human\]/);
    assert.match(output, /<df-skeleton class="sk-logo" \[animated\]="false"/);
  });

  it('preserves structural/control-flow context and attributes while dropping display utilities', () => {
    const output = migrate(`
      @if (loading) {
        @for (row of rows; track row) {
          <span *ngIf="visible" class="placeholder d-inline-block d-md-block w-100" id="row" [title]="title"></span>
        }
      }
    `);
    assert.match(output, /@if \(loading\)/);
    assert.match(output, /@for \(row of rows; track row\)/);
    assert.match(output, /<df-skeleton \*ngIf="visible" id="row" \[title\]="title" \[animated\]="false" \/>/);
    assert.ok(!output.includes('class='));
    assert.ok(!output.includes('</df-skeleton>'));
  });

  it('drops layout display classes from skeletons but preserves visibility combinations and parent layout', () => {
    const output = migrate(`
      <div class="d-flex gap-2">
        <span class="placeholder d-flex d-inline-flex d-md-block mb-2"></span>
        <span class="placeholder d-none d-md-block col-6"></span>
      </div>
    `);
    assert.match(output, /<div class="d-flex gap-2">/);
    assert.match(output, /<df-skeleton class="mb-2" \[animated\]="false" \/>/);
    assert.match(output, /<df-skeleton class="d-none d-md-block col-6" \[animated\]="false"/);
  });

  it('emits self-closing tags from paired, self-closing and void hosts without losing nearby content', () => {
    const output = migrate(`
      <span class="placeholder">
      </span><p>Keep this</p>
      <div class="placeholder"></div>
      <input class="placeholder" />
      <input class="placeholder">
      <button class="placeholder"></button>
    `);
    assert.equal((output.match(/<df-skeleton\b[^>]*\/>/g) ?? []).length, 5);
    assert.ok(!output.includes('</df-skeleton>'));
    assert.match(output, /\/><p>Keep this<\/p>/);
  });

  it('maps placeholder buttons and inputs to decorative control variants and removes native control styling', () => {
    const output = migrate(`
      <div class="placeholder-glow">
        <button type="button" class="btn btn-primary disabled placeholder col-6 d-inline-flex" disabled></button>
        <button dfButton class="placeholder btn-sm me-2" [disabled]="loading" tabindex="-1"></button>
        <input type="text" class="placeholder form-control form-control-lg w-100" [readOnly]="loading" disabled placeholder="Loading" [required]="required" [maxLength]="limit" />
      </div>
    `);
    assert.match(output, /<df-skeleton class="col-6" variant="button" \/>/);
    assert.match(output, /<df-skeleton class="me-2" variant="button" height="sm" \/>/);
    assert.match(output, /<df-skeleton variant="form-field" height="lg" \/>/);
    assert.ok(!output.includes('placeholder-glow'));
    assert.ok(!output.includes('unsupported-host'));
    assert.ok(!output.includes('custom-styles'));
    assert.ok(!output.includes('[animated]="false"'));
    assert.ok(!/\b(?:disabled|readonly|type|dfButton|tabindex|placeholder)=?["\s>]/.test(output));
  });

  it('omits default full width for text, rectangles and form fields while preserving other widths and variants', () => {
    for (const template of [
      '<span class="placeholder w-100"></span>',
      '<span class="placeholder col-12"></span>',
      '<span class="placeholder" style="width: 100%"></span>',
      '<div class="placeholder w-100 h-100"></div>',
      '<div class="placeholder col-12 h-100"></div>',
      '<div class="placeholder" style="width: 100%; height: 24px"></div>',
      '<input class="placeholder w-100" />',
      '<input class="placeholder col-12" />',
      '<input class="placeholder" style="width: 100%" />'
    ]) {
      const output = migrate(template);
      assert.match(output, /<df-skeleton\b/);
      assert.doesNotMatch(output, /\bwidth=/);
    }

    const output = migrate(`
      <input class="placeholder w-50" />
      <button class="placeholder w-100"></button>
      <span class="placeholder rounded-circle w-100"></span>
      <span class="placeholder rounded-pill col-12"></span>
    `);
    assert.match(output, /variant="form-field" width="50%"/);
    assert.match(output, /variant="circle" width="100%"/);
    assert.equal((output.match(/variant="button" width="100%"/g) ?? []).length, 1);
    assert.match(output, /class="col-12" variant="button" \[animated\]="false"/);
  });

  it('gives native control variants precedence over roundness and maps explicit heights before size classes', () => {
    const output = migrate(`
      <button class="placeholder btn-lg rounded-circle col-3" style="height: 31px"></button>
      <input class="placeholder form-control-sm rounded-pill" style="width: 80px; height: 24px" />
    `);
    assert.match(output, /class="col-3" variant="button" height="31px"/);
    assert.match(output, /variant="form-field" width="80px" height="24px"/);
    assert.ok(!output.includes('rounded-'));
  });

  it('moves complete glow and wave regions to per-skeleton animation without removing layout wrappers', () => {
    const output = migrate(`
      <div class="placeholder-glow d-flex" aria-busy="true">
        <h3><span class="placeholder col-6"></span></h3>
        <div class="placeholder-wave"><span class="placeholder col-12"></span></div>
      </div>
      <span class="placeholder placeholder-wave w-50"></span>
    `);
    assert.match(output, /<div class="d-flex" aria-busy="true">/);
    assert.ok(!output.includes('placeholder-glow'));
    assert.ok(!output.includes('placeholder-wave'));
    assert.ok(!output.includes('[animated]="false"'));
    assert.match(output, /<h3>/);
  });

  it('preserves partial wave regions and static glow needed by skipped descendants', () => {
    const output = migrate(`
      <div class="placeholder-wave"><span class="placeholder col-6"></span><img src="logo.png" /></div>
      <div class="placeholder-glow"><span class="placeholder col-4"></span><h3 class="placeholder"></h3></div>
    `);
    assert.match(output, /<span class="placeholder col-6"><\/span>/);
    assert.match(output, /<df-skeleton class="col-4"/);
    assert.match(output, /<div class="placeholder-glow">/);
    assert.match(output, /placeholder\.animation-wrapper\): \[human\]/);
    assert.match(output, /placeholder\.unsupported-host\): \[human\]/);
  });

  it('leaves headings, bound form controls, references, behavior and real content for review', () => {
    for (const template of [
      '<h1 class="placeholder col-7"></h1>',
      '<button class="placeholder" (click)="select()"></button>',
      '<button class="placeholder" form="search"></button>',
      '<input class="placeholder w-100" formControlName="name" />',
      '<input class="placeholder" [formControl]="control" />',
      '<input class="placeholder" [(ngModel)]="name" />',
      '<input class="placeholder" [value]="name" />',
      '<img class="placeholder hotel-image" />',
      '<span class="placeholder" (click)="select()"></span>',
      '<span #shape class="placeholder"></span>',
      '<span class="placeholder" tabindex="0"></span>',
      '<span class="placeholder">{{ label }}</span>',
      '<div class="placeholder"><span>Content</span></div>'
    ]) {
      const output = migrate(template);
      assert.ok(output.includes(template), output);
      assert.match(output, /TODO\(df-migration placeholder\.(?:unsupported-host|non-empty)\): \[human\]/);
      assert.ok(!output.includes('<df-skeleton'));
    }
  });

  it('leaves dynamic classes and bound or conflicting sizes unchanged with TODOs', () => {
    for (const template of [
      '<span class="placeholder {{ size }}"></span>',
      '<span class="placeholder" [ngClass]="classes"></span>',
      '<span [class.placeholder]="loading"></span>',
      '<span [ngClass]="{ placeholder: loading }"></span>',
      '<span ngClass="placeholder"></span>',
      '<span class="placeholder" [style.width.px]="width"></span>',
      '<span class="placeholder col-6" [ngStyle]="{height: size + \'px\'}"></span>',
      '<span class="placeholder" style="width: 80px !important"></span>',
      '<span class="placeholder w-50 w-75"></span>',
      '<span class="placeholder" width="10"></span>',
      '<span class="placeholder" style="width:20px; width:30px"></span>',
      '<span class="placeholder" style="invalid"></span>',
      '<button class="placeholder btn-sm btn-lg"></button>',
      '<input class="placeholder form-control-sm form-control-lg" />',
      '<input class="placeholder" [size]="columns" />'
    ]) {
      const output = migrate(template);
      assert.ok(output.includes(template), output);
      assert.match(output, /TODO\(df-migration placeholder\.(?:dynamic|sizing)\): \[human\]/);
      assert.ok(!output.includes('<df-skeleton'));
    }
  });

  it('does not migrate children of dynamic animation wrappers', () => {
    const output = migrate('<div [class.placeholder-glow]="animate"><span class="placeholder col-6"></span></div>');
    assert.ok(!output.includes('<df-skeleton'));
    assert.match(output, /placeholder\.dynamic/);
    assert.match(output, /placeholder\.animation-wrapper/);
  });

  it('escapes decoded class and style values for either attribute quote delimiter', () => {
    const output = migrate(`
      <span class="placeholder x&quot;y" style="width: 80px"></span>
      <span class='placeholder x&#39;y' style='width: 80px; --label: &quot;a&#39;b&quot;'></span>
    `);
    assert.match(output, /class="x&quot;y"/);
    assert.match(output, /class='x&#39;y'/);
    assert.match(output, /--label: &quot;a&#39;b&quot;/);
  });

  it('keeps already migrated and unrelated content unchanged', () => {
    const template = '<df-skeleton width="20ch" /><input placeholder="Name" /><span class="search-placeholder"></span>';
    assert.equal(migrate(template), template);
  });
});

describe('migrate-placeholder schematic', () => {
  const runner = new SchematicTestRunner('schematics', require.resolve('../../collection.json'));
  let context: ComponentMigrationTestContext;

  beforeEach(() => {
    context = setupComponentMigrationTest(runner, __dirname);
  });

  afterEach(() => {
    cleanupComponentMigrationTest(context);
  });

  it('scans placeholders and wrappers without writing migration artifacts', async () => {
    const before = context.tree.readContent('/placeholder.component.ts');
    await runner.runSchematic('migrate-placeholder', { project: 'app', scan: true }, context.tree);
    assert.ok(context.logs.includes('placeholder: 7 usages'));
    assert.equal(context.tree.readContent('/placeholder.component.ts'), before);
    assert.ok(!context.tree.exists('/.df-migration/prompt.md'));
  });

  it('includes placeholders in the root discovery scan', async () => {
    await runner.runSchematic('component-migration', { project: 'app' }, context.tree);
    assert.ok(context.logs.includes('placeholder: 7 usages'));
  });

  it('migrates inline/external templates and standalone/NgModule imports', async () => {
    await runner.runSchematic('migrate-placeholder', { project: 'app' }, context.tree);
    for (const file of ['placeholder.component.ts', 'module-placeholder.component.html', 'placeholder.module.ts']) {
      expectTestCaseOutputFile(context.tree, __dirname, file);
    }
    assert.match(
      context.tree.readContent('/indirect-placeholder.component.ts'),
      /placeholder\.indirect-component-imports/
    );
    assert.ok(context.tree.exists('/.df-migration/prompt.md'));
    assert.match(context.tree.readContent('/.df-migration/placeholder/guide.md'), /placeholder\.sizing/);
  });

  it('marks stylesheet selectors for human review without changing declarations', async () => {
    await runner.runSchematic('migrate-placeholder', { project: 'app' }, context.tree);
    expectTestCaseOutputFile(context.tree, __dirname, 'placeholder.component.scss');
  });

  it('is idempotent including imports, style and skipped-case TODOs', async () => {
    context.tree.create(
      '/skipped.component.ts',
      `
      import { Component } from '@angular/core';
      @Component({ template: '<span class="placeholder" [class.w-75]="wide"></span>' })
      export class SkippedComponent {}
    `
    );
    await expectSchematicIdempotent(runner, 'migrate-placeholder', context);
  });
});
