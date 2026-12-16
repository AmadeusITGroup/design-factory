import '@angular/compiler';
import '@angular/localize/init';
import { Component, resolveForwardRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { BrowserTestingModule, platformBrowserTesting } from '@angular/platform-browser/testing';
import { JSDOM } from 'jsdom';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { after, before, mock, test } from 'node:test';

const dist = new URL('../dist/', import.meta.url);
const bundles = new Map();
const queries = [];

before(async () => {
  const { window } = new JSDOM();
  Object.assign(globalThis, { window, document: window.document, Node: window.Node });
  after(() => window.close());

  // Capture the raw declarations at the JIT boundary, before Angular compiles them.
  const facade = globalThis.ng.ɵcompilerFacade;
  for (const method of ['compileComponentDeclaration', 'compileDirectiveDeclaration']) {
    const compile = facade[method];
    mock.method(facade, method, function (env, url, declaration) {
      for (const query of [...(declaration.queries ?? []), ...(declaration.viewQueries ?? [])]) {
        queries.push({ name: `${declaration.type.name}.${query.propertyName}`, predicate: query.predicate });
      }
      return compile.call(this, env, url, declaration);
    });
  }

  // Native ESM loads the production bundles without path aliases, transforms, or the Angular linker.
  const { exports } = JSON.parse(await readFile(new URL('package.json', dist), 'utf8'));
  for (const [entryPoint, conditions] of Object.entries(exports)) {
    if (conditions.default?.endsWith('.mjs')) {
      bundles.set(entryPoint, await import(new URL(conditions.default, dist).href));
    }
  }
});

after(() => mock.restoreAll());

/**
 * Test that all packaged Angular queries retain their predicates in JIT mode.
 *
 * We needed this as some testing environments like vitest do not automatically preserve Angular query predicates.
 * The example was the test below, where the form field could not be used inside a vitest test of an application using the packaged Angular components.
 */
void test('all packaged Angular queries retain their predicates in JIT', () => {
  assert.ok(queries.length > 0, 'No partial Angular query declarations were inspected');
  const missing = queries.filter(({ predicate }) => resolveForwardRef(predicate) == null).map(({ name }) => name);
  assert.deepEqual(missing, [], 'Packaged queries with missing predicates');
});

void test('a consumer can render a packaged form field with a projected label and input', async () => {
  const { DfFormField, DfLabel, DfHint } = bundles.get('./form-field');
  const { DfInput } = bundles.get('./input');

  class Host {}
  Component({
    imports: [DfFormField, DfLabel, DfHint, DfInput],
    template: `
      <df-form-field>
        <df-label>Name</df-label>
        <input dfInput id="name" />
        <df-hint id="name-hint">Enter your name</df-hint>
      </df-form-field>
    `
  })(Host);

  TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  try {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();

    const field = fixture.nativeElement.querySelector('df-form-field');
    assert.equal(field.querySelector('label').htmlFor, 'name');
    assert.equal(field.querySelector('input').getAttribute('aria-describedby'), 'name-hint');
  } finally {
    TestBed.resetTestingModule();
    TestBed.resetTestEnvironment();
  }
});
