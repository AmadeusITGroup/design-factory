import { ASTWithSource, parseTemplate } from '@angular/compiler';
import { SchematicTestRunner } from '@angular-devkit/schematics/testing';
import assert from 'node:assert';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, it } from 'node:test';
import * as ts from 'typescript';
import { runInNewContext } from 'node:vm';
import {
  cleanupComponentMigrationTest,
  ComponentMigrationTestContext,
  expectSchematicIdempotent,
  expectTestCaseOutputFile,
  setupComponentMigrationTest
} from '../shared/testing';
import { findTemplateElements } from '../shared/template-edits';
import { paginationMigration } from './migration';

describe('pagination Angular fixtures', () => {
  it('compiles every input and output fixture with strict Angular template checking', async () => {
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
    assert.equal(
      diagnostics.length,
      0,
      ts.formatDiagnostics(diagnostics, {
        getCanonicalFileName: (fileName) => fileName,
        getCurrentDirectory: () => __dirname,
        getNewLine: () => '\n'
      })
    );
  });
});

describe('pagination template migration', () => {
  function migrate(template: string): string {
    return paginationMigration.migrateTemplate!(template).content;
  }

  it('preserves compatible bindings, handlers, metadata, and unrelated classes', () => {
    const result = migrate(
      '<ngb-pagination aria-label="Pages" [(page)]="page" [collectionSize]="total" [pageSize]="size" ' +
        '(pageChange)="load($event)" [boundaryLinks]="true" [disabled]="busy" class="with-boundary-links mx-2" ' +
        '[class.with-boundary-links]="show" [class.highlight]="active" data-cy="pages" size="lg"></ngb-pagination>'
    );
    assert.match(result, /<df-pagination /);
    assert.match(result, /<\/df-pagination>/);
    for (const attribute of [
      '[(page)]="page"',
      '(pageChange)="load($event)"',
      '[collectionSize]="total"',
      '[pageSize]="size"',
      '[boundaryLinks]="true"',
      '[disabled]="busy"',
      'class="mx-2"',
      '[class.highlight]="active"',
      'data-cy="pages"',
      'size="lg"'
    ]) {
      assert.ok(result.includes(attribute), attribute);
    }
    assert.doesNotMatch(result, /with-boundary-links/);
  });

  it('removes legacy ngClass map tokens without dropping unrelated classes or expressions', () => {
    for (const map of ["{ 'with-boundary-links': true }", "{ 'df-custom-pages': enabled }"]) {
      const result = migrate(`<ngb-pagination [collectionSize]="100" aria-label="Pages" [ngClass]="${map}" />`);
      assert.doesNotMatch(result, /ngClass|with-boundary-links|df-custom-pages/);
      assert.equal(migrate(result), result);
    }
    const result = migrate(
      `<ngb-pagination [collectionSize]="100" aria-label="Pages" ` +
        `[ngClass]="{ 'with-boundary-links': true, 'df-custom-pages compact': enabled, highlight: isActive() }" />`
    );
    assert.doesNotMatch(result, /with-boundary-links|df-custom-pages/);
    assert.ok(result.includes('&quot;compact&quot;: enabled'));
    assert.ok(result.includes('&quot;highlight&quot;: isActive()'));
    assert.equal(parseTemplate(result, 'class-map.html').errors, null);
    assert.equal(migrate(result), result);
    const dynamic = migrate(
      `<ngb-pagination [collectionSize]="100" aria-label="Pages" [ngClass]="paginationClasses" />`
    );
    assert.ok(dynamic.includes('[ngClass]="paginationClasses"'));
    const spread = migrate(
      `<ngb-pagination [collectionSize]="100" aria-label="Pages" ` +
        `[ngClass]="{ 'with-boundary-links': true, ...paginationClasses }" />`
    );
    assert.ok(spread.includes(`[ngClass]="{ 'with-boundary-links': true, ...paginationClasses }"`));
  });

  it('records original unsupported settings without forwarding invalid inputs', () => {
    const result = migrate(
      '<ngb-pagination aria-label="Pages" [collectionSize]="100" [maxSize]="limit()" rotate="false" ' +
        '[ellipses]="false" [directionLinks]="false" [attr.maxSize]="qaValue" />'
    );
    assert.match(result, /pagination\.page-range\): Removed unsupported/);
    const tag = result.slice(result.indexOf('<df-pagination'));
    assert.doesNotMatch(tag, /\[maxSize\]|rotate=|\[ellipses\]|\[directionLinks\]/);
    assert.match(tag, /\[attr.maxSize\]="qaValue"/);
    assert.match(result, /Removed unsupported legacy settings: \[maxSize\]="limit\(\)", rotate="false"/);
  });

  it('preserves decoded ngClass keys and expressions containing HTML entities', () => {
    for (const { map, expected } of [
      {
        map: `{ 'with-boundary-links': true, highlight: title === '&quot;word&quot;' }`,
        expected: { highlight: true }
      },
      {
        map: `{ 'with-boundary-links': enabled &amp;&amp; visible, highlight: true }`,
        expected: { highlight: true }
      },
      {
        map: `{ 'df-custom-pages &amp;quot;': true, compact: enabled &amp;&amp; visible }`,
        expected: { '&quot;': true, compact: true }
      }
    ]) {
      const result = migrate(`<ngb-pagination [collectionSize]="100" aria-label="Pages" [ngClass]="${map}" />`);
      assert.equal(parseTemplate(result, 'entity-class-map.html').errors, null);
      const binding = findTemplateElements(result, (element) => element.name === 'df-pagination')[0].inputs.find(
        (input) => input.name === 'ngClass'
      )!;
      assert.ok(binding.value instanceof ASTWithSource);
      const value = runInNewContext(`(${binding.value.source})`, { title: '"word"', enabled: true, visible: true });
      assert.deepEqual(value, expected);
      assert.equal(migrate(result), result);
    }
  });

  it('maps static numeric page and adds an accessible name without inventing a collection size', () => {
    const result = migrate('<ngb-pagination page="3" />');
    assert.match(result, /\[page\]="3"/);
    assert.doesNotMatch(result, /collectionSize/);
    assert.match(result, /aria-label="Pagination"/);
    assert.match(result, /pagination\.aria-label\): \[human\]/);
    assert.equal(parseTemplate(result, 'test.html').errors, null);
  });

  it('preserves a nonnumeric static page value for explicit human review', () => {
    const template = '<ngb-pagination page="invalid" />';
    const result = paginationMigration.migrateTemplate!(template);
    assert.ok(result.content.includes(template));
    assert.match(result.content, /pagination\.review\): \[human\]/);
    assert.deepEqual(result.standaloneImports ?? [], []);
    assert.equal(migrate(result.content), result.content);
  });

  it('keeps HTML comment delimiters in removed expressions from breaking the output', () => {
    const result = migrate(`<ngb-pagination aria-label="Pages" [collectionSize]="100" [maxSize]="flag ? '-->' : 5" />`);
    assert.equal(parseTemplate(result, 'test.html').errors, null);
    assert.match(result, /&#45;&#45;>/);
  });

  it('uses a bound accessible name as the required input without adding a default', () => {
    const result = migrate('<ngb-pagination [attr.aria-label]="label | translate" [collectionSize]="100" />');
    assert.match(result, /\[aria-label\]="label \| translate"/);
    assert.doesNotMatch(result, /aria-label="Pagination"|pagination\.aria-label/);
  });

  it('preserves custom page entry, routed content, and direction templates for the second pass', () => {
    for (const content of [
      '<ng-template ngbPaginationNumber let-page><a [routerLink]="[page]">{{ page }}</a></ng-template>',
      '<ng-template ngbPaginationPrevious>Previous</ng-template>',
      '<ng-template ngbPaginationFirst>First</ng-template>'
    ]) {
      const template = `<ngb-pagination [collectionSize]="100" [maxSize]="5">${content}</ngb-pagination>`;
      const result = paginationMigration.migrateTemplate!(template);
      assert.ok(result.content.includes(template));
      assert.match(result.content, /pagination\.custom-template/);
      assert.deepEqual(result.standaloneImports ?? [], []);
      assert.equal(migrate(result.content), result.content);
    }
  });

  it('migrates comment-only content and ignores commented-out pagination', () => {
    const result = migrate(
      '<!-- <ngb-pagination /> -->\n<ngb-pagination aria-label="Pages" [collectionSize]="100"><!-- note --></ngb-pagination>'
    );
    assert.match(result, /<!-- <ngb-pagination \/> -->/);
    assert.match(result, /<df-pagination .*><!-- note --><\/df-pagination>/);
  });

  it('traverses control flow and structural directives without changing their expressions', () => {
    const result = migrate(
      '@if (total > 0) { <ngb-pagination *ngIf="visible" [collectionSize]="total" aria-label="Pages" /> }'
    );
    assert.match(result, /@if \(total > 0\)/);
    assert.match(result, /<df-pagination \*ngIf="visible"/);
  });

  it('updates exportAs references and flags direct instance API usage', () => {
    const result = migrate(
      '<ngb-pagination #pager="ngbPagination" [collectionSize]="100" aria-label="Pages" />' +
        '<button (click)="pager.selectPage(2)">Select</button>'
    );
    assert.match(result, /#pager /);
    assert.doesNotMatch(result, /="ngbPagination"/);
    assert.match(result, /pagination\.programmatic-api/);
    assert.match(result, /pager.select\(2\)/);
    assert.doesNotMatch(result, /pager.selectPage/);
  });

  it('migrates a standard page-entry template, input ID, and bound readonly/disabled state', () => {
    const result = paginationMigration.migrateTemplate!(`
<ngb-pagination [(page)]="current" [collectionSize]="total" [pageSize]="size" aria-label="Pages">
  <ng-template ngbPaginationPages let-page let-pages="pages">
    <label for="page-input">Page</label>
    <input id="page-input" [value]="page" [disabled]="loading" [readonly]="readOnly" />
    <span>of {{ pages.length }}</span>
  </ng-template>
</ngb-pagination>`);
    assert.match(result.content, /<df-pagination-input/);
    assert.match(result.content, /id="page-input"/);
    assert.match(result.content, /\[disabled\]="loading"/);
    assert.match(result.content, /\[readonly\]="readOnly"/);
    assert.doesNotMatch(result.content, /ngbPaginationPages|<input|<span/);
    assert.deepEqual(result.componentMembers, []);
    assert.deepEqual(result.standaloneImports, [
      { moduleName: '@design-factory/angular/pagination', symbolName: 'DfPaginationInput' }
    ]);
  });

  it('maps native boolean attributes to component inputs using attribute-presence semantics', () => {
    for (const name of ['disabled', 'readonly']) {
      for (const attribute of [name, `${name}=""`, `${name}="false"`, `${name}="true"`]) {
        const result = migrate(`<ngb-pagination [collectionSize]="100" aria-label="Pages">
<ng-template ngbPaginationPages let-page let-pages="pages">
<label>Page</label><input [value]="page" ${attribute} /><span>of {{ pages.length }}</span>
</ng-template></ngb-pagination>`);
        const element = findTemplateElements(result, (element) => element.name === 'df-pagination-input')[0];
        assert.equal(element.attributes.find((attribute) => attribute.name === name)?.value, '');
        assert.equal(parseTemplate(result, 'static-boolean-attribute.html').errors, null);
      }
      const result = migrate(`<ngb-pagination [collectionSize]="100" aria-label="Pages">
<ng-template ngbPaginationPages let-page let-pages="pages">
<label>Page</label><input [value]="page" [attr.${name}]="ready &amp;&amp; state" />
<span>of {{ pages.length }}</span></ng-template></ngb-pagination>`);
      assert.equal(parseTemplate(result, 'bound-boolean-attribute.html').errors, null);
      const element = findTemplateElements(result, (element) => element.name === 'df-pagination-input')[0];
      const binding = element.inputs.find((input) => input.name === name)?.value;
      assert.ok(binding instanceof ASTWithSource);
      assert.equal(binding.source, '(ready && state) != null');
      assert.doesNotMatch(result, new RegExp(`\\[attr\\.${name}\\]`));
      for (const state of [null, undefined, false, true, '', 'false', 0, 1]) {
        assert.equal(runInNewContext(binding.source!, { ready: true, state }), state != null);
      }
      assert.equal(migrate(result), result);
    }
  });

  it('keeps the host disabled input when the internal input has an attribute binding', () => {
    const result = migrate(`<ngb-pagination [collectionSize]="100" aria-label="Pages" [disabled]="loading">
<ng-template ngbPaginationPages let-page let-pages="pages">
<label>Page</label><input [value]="page" [attr.disabled]="inputDisabled ? '' : null" />
<span>of {{ pages.length }}</span></ng-template></ngb-pagination>`);
    const element = findTemplateElements(result, (element) => element.name === 'df-pagination-input')[0];
    assert.equal(element.inputs.filter((input) => input.name === 'disabled').length, 1);
    assert.match(result, /\[disabled\]="loading"/);
    assert.doesNotMatch(result, /inputDisabled/);
  });

  it('adapts translated prefix counts and page-count-independent suffix labels', () => {
    const result = paginationMigration.migrateTemplate!(`
<ngb-pagination [page]="current" [collectionSize]="total" [pageSize]="size" aria-label="Pages">
  <ng-template ngbPaginationPages let-currentPage let-pageNumbers="pages">
    <span>{{ 'page.label' | translate: { count: pageNumbers.length } }}</span>
    <input id="page-input" [value]="currentPage" />
    <span>{{ 'page.count' | translate }}</span>
  </ng-template>
</ngb-pagination>`);
    assert.match(result.content, /\[inputPrefixLabel\]/);
    assert.match(result.content, /\[inputSuffixLabel\]/);
    assert.match(result.content, /translate: \{ count: dfPaginationInputPageCount\(\(total\), \(size\)\) \}/);
    assert.doesNotMatch(result.content, /pageNumbers\.length/);
    assert.equal(parseTemplate(result.content, 'translated.html').errors, null);
    const members = result.componentMembers!;
    assert.equal(members.length, 2);
    const code = ts.transpileModule(
      `class Helpers { ${members.map((member) => member.declaration).join('\n')} }`,
      {}
    ).outputText;
    const helpers: Record<string, (...args: unknown[]) => unknown> = runInNewContext(`${code}\nnew Helpers()`);
    assert.equal(helpers['dfPaginationInputPageCount'](101, 10), 11);
    assert.equal(helpers['dfPaginationInputPageCount'](0, 10), 1);
    assert.equal(helpers['dfPaginationInputPageCount'](100, 0), 1);
    assert.equal(helpers['dfPaginationInputPageCount'](NaN, 10), 1);
    assert.equal(helpers['dfPaginationInputPageCount'](-100, 10), 1);
    assert.equal(helpers['dfPaginationInputPageCount']('101', '10'), 11);
    const suffix = helpers['dfPaginationInputSuffixLabel']('translated suffix');
    assert.equal(typeof suffix, 'function');
    if (typeof suffix === 'function') {
      assert.equal(suffix(11), 'translated suffix');
      assert.equal(suffix(3), 'translated suffix');
    }
  });

  it('keeps quoted translation keys containing pages.length intact', () => {
    const result = paginationMigration.migrateTemplate!(`
<ngb-pagination [collectionSize]="100" aria-label="Pages">
  <ng-template ngbPaginationPages let-page let-pages="pages">
    <label translate="PAGE"></label><input [value]="page" />
    <span>{{ 'literal.pages.length' | translate }}</span>
  </ng-template>
</ngb-pagination>`);
    assert.match(result.content, /literal\.pages\.length/);
    assert.match(result.content, /\[inputPrefixLabel\]="'PAGE' \| translate"/);
    assert.equal(parseTemplate(result.content, 'keys.html').errors, null);
  });

  it('preserves conflicting host/input IDs and non-input custom content', () => {
    for (const content of [
      '<ng-template ngbPaginationPages let-page let-pages="pages"><label>Page</label><input id="inner" /><span>of {{ pages.length }}</span></ng-template>',
      '<ng-template ngbPaginationPages let-page let-pages="pages"><label>Page</label><input /><span>of {{ pages.length }}</span><button (click)="extra()">Extra</button></ng-template>'
    ]) {
      const result = migrate(`<ngb-pagination id="outer" [collectionSize]="100">${content}</ngb-pagination>`);
      assert.match(result, /<ngb-pagination/);
      assert.match(result, /pagination\.custom-template/);
    }
  });

  it('maps bound input IDs and records every removed input handler and QA binding', () => {
    const result = migrate(`<ngb-pagination [collectionSize]="100" aria-label="Pages">
<ng-template ngbPaginationPages let-page let-pages="pages">
<label>Page</label><input [attr.id]="inputId" [attr.qa-id]="qaId" [value]="page"
(input)="trackInput($event)" (blur)="onPage(page, $event.target)" />
<span>of {{ pages.length }}</span></ng-template></ngb-pagination>`);
    assert.match(result, /\[id\]="inputId"/);
    assert.match(result, /\[attr\.qa-id\]="qaId"/);
    assert.match(result, /\(input\)="trackInput\(\$event\)"/);
    assert.match(result, /\(blur\)="onPage\(page, \$event\.target\)"/);
    assert.doesNotMatch(result.slice(result.indexOf('<df-pagination-input')), /qa-id|trackInput|onPage/);
  });

  it('preserves prefix translation directive parameters and safe page-count reads', () => {
    const result = paginationMigration.migrateTemplate!(`<ngb-pagination [collectionSize]="total" aria-label="Pages">
<ng-template ngbPaginationPages let-page let-pages="pages">
<label [translate]="prefixKey" [translateParams]="{ count: pages?.length }"></label><input [value]="page" />
<span translate="COUNT"></span>
</ng-template></ngb-pagination>`);
    assert.match(result.content, /\(prefixKey\) \| translate/);
    assert.match(result.content, /COUNT/);
    assert.match(result.content, /translate: \(\{ count: dfPaginationInputPageCount/);
    assert.doesNotMatch(result.content, /pages\?\.length/);
    assert.equal(parseTemplate(result.content, 'directives.html').errors, null);
  });

  it('does not rewrite explicit component properties that share a template-context name', () => {
    const result = paginationMigration.migrateTemplate!(`<ngb-pagination [collectionSize]="100" aria-label="Pages">
<ng-template ngbPaginationPages let-page let-pages="pages">
<label>Page</label><input [value]="page" /><span>{{ this.pages.length }} {{ page }}</span>
</ng-template></ngb-pagination>`);
    assert.match(result.content, /this\.pages\.length/);
    assert.doesNotMatch(result.content, /dfPaginationInputPageCount/);
    assert.equal(parseTemplate(result.content, 'explicit-this.html').errors, null);
  });

  it('converts interpolated translation directive keys into valid binding expressions', () => {
    const result = migrate(`<ngb-pagination [collectionSize]="100" aria-label="Pages">
<ng-template ngbPaginationPages let-page let-pages="pages">
<label translate="{{ namespace + 'PAGE' }}"></label><input [value]="page" />
<span>of {{ pages.length }}</span></ng-template></ngb-pagination>`);
    assert.match(result, /namespace \+ 'PAGE'/);
    assert.equal(parseTemplate(result, 'interpolated-translation.html').errors, null);
    assert.doesNotMatch(result.slice(result.indexOf('<df-pagination-input')), /\{\{/);
  });

  it('preserves empty labels and Angular null interpolation semantics', () => {
    const result = migrate(`<ngb-pagination [collectionSize]="100" aria-label="Pages">
<ng-template ngbPaginationPages let-page let-pages="pages">
<label></label><input [value]="page" /><span>{{ optionalLabel }}</span>
</ng-template></ngb-pagination>`);
    assert.ok(result.includes('[inputPrefixLabel]="\'\'"'));
    assert.match(result, /\(optionalLabel\) \?\? ''/);
    assert.equal(parseTemplate(result, 'empty-label.html').errors, null);
  });

  it('uses valid expressions for static and interpolated host inputs in generated labels', () => {
    for (const attributes of [
      'collectionSize="100" pageSize="10" page="2"',
      'collectionSize="{{ total }}" pageSize="{{ size }}" page="{{ current }}"'
    ]) {
      const result = migrate(`<ngb-pagination ${attributes} aria-label="Pages">
<ng-template ngbPaginationPages let-page let-pages="pages">
<label>{{ page }} / {{ pages.length }}</label><input [value]="page" /><span>{{ 'COUNT' | translate }}</span>
</ng-template></ngb-pagination>`);
      assert.match(result, /<df-pagination-input/);
      assert.equal(parseTemplate(result, 'host-inputs.html').errors, null);
    }
  });

  it('binds a multiline translated prefix directly without retaining formatting whitespace', () => {
    const result = migrate(`<ngb-pagination [collectionSize]="100" aria-label="Pages">
<ng-template ngbPaginationPages let-page let-pages="pages">
<label>
  {{ 'COMMON.PAGINATION.PAGE' | translate }}
</label>
<input [value]="page" /><span>of {{ pages.length }}</span>
</ng-template></ngb-pagination>`);
    assert.match(result, /\[inputPrefixLabel\]="'' \+ \(\('COMMON\.PAGINATION\.PAGE' \| translate\) \?\? ''\)"/);
    assert.doesNotMatch(result, /&quot;|\.trim\(\)|\\n/);
    assert.equal(parseTemplate(result, 'multiline-prefix.html').errors, null);
  });

  it('normalizes multiline suffix formatting while retaining spaces around interpolated values', () => {
    const result = migrate(`<ngb-pagination [collectionSize]="cmdOutputList.length" [pageSize]="1" aria-label="Pages">
<ng-template ngbPaginationPages let-page let-pages="pages">
<label>Page</label><input [value]="page" />
<span>
                          of {{ cmdOutputList.length }}
</span>
</ng-template></ngb-pagination>`);
    assert.ok(result.includes('[inputSuffixLabel]="dfPaginationInputSuffixLabel(\'of \' + cmdOutputList.length)"'));
    assert.doesNotMatch(result, /\\n| {5}/);
    const binding = result.match(/\[inputSuffixLabel\]="([^"]+)"/)![1].replaceAll('&quot;', '"');
    const suffix: (pageCount: number) => string = runInNewContext(binding, {
      dfPaginationInputSuffixLabel: (label: string) => () => label,
      cmdOutputList: ['first', 'second']
    });
    assert.equal(suffix(2), 'of 2');
    assert.equal(parseTemplate(result, 'multiline-suffix.html').errors, null);
    assert.equal(migrate(result), result);
  });

  it('keeps single-expression numeric prefixes string-valued', () => {
    const result = migrate(`<ngb-pagination [page]="current" [collectionSize]="100" aria-label="Pages">
<ng-template ngbPaginationPages let-page let-pages="pages">
<label>{{ page }}</label><input [value]="page" /><span>of {{ pages.length }}</span>
</ng-template></ngb-pagination>`);
    assert.match(result, /\[inputPrefixLabel\]="'' \+ \(\(\(current\)\) \?\? ''\)"/);
    assert.equal(parseTemplate(result, 'numeric-prefix.html').errors, null);
  });

  it('preserves label quotes, backslashes, and literal entity text', () => {
    const result = migrate(`<ngb-pagination [collectionSize]="100" aria-label="Pages">
<ng-template ngbPaginationPages let-page let-pages="pages">
<label>Page</label><input [value]="page" />
<span>Owner's "pages" \\ docs &amp;quot;</span>
</ng-template></ngb-pagination>`);
    const binding = result
      .match(/\[inputSuffixLabel\]="([^"]+)"/)![1]
      .replaceAll('&quot;', '"')
      .replaceAll('&amp;', '&');
    const suffix: (pageCount: number) => string = runInNewContext(binding, {
      dfPaginationInputSuffixLabel: (label: string) => () => label
    });
    assert.equal(suffix(10), 'Owner\'s "pages" \\ docs &quot;');
    assert.equal(parseTemplate(result, 'escaped-label.html').errors, null);
    const inlineResult = migrate(`<ngb-pagination [collectionSize]="100" aria-label="Pages">
<ng-template ngbPaginationPages let-page let-pages="pages">
<label>Page</label><input [value]="page" /><span>Owner's pages</span>
</ng-template></ngb-pagination>`);
    const decoded: string = runInNewContext('`' + inlineResult + '`');
    assert.equal(parseTemplate(decoded, 'inline-apostrophe.html').errors, null);
  });

  it('preserves decoded operators and string literals in prefix and suffix expressions', () => {
    for (const { label, expected } of [
      { label: '{{ ready &amp;&amp; title }}', expected: 'Tom & Jerry' },
      { label: "{{ 'Tom &amp; Jerry' }}", expected: 'Tom & Jerry' },
      { label: "{{ '&amp;quot;' }}", expected: '&quot;' },
      {
        label: "Names: {{ 'Tom &amp; Jerry' }} / {{ ready &amp;&amp; title }}",
        expected: 'Names: Tom & Jerry / Tom & Jerry'
      }
    ]) {
      const result = migrate(`<ngb-pagination [collectionSize]="100" aria-label="Pages">
<ng-template ngbPaginationPages let-page let-pages="pages">
<label>${label}</label><input [value]="page" /><span>${label}</span>
</ng-template></ngb-pagination>`);
      assert.equal(parseTemplate(result, 'entity-labels.html').errors, null);
      const element = findTemplateElements(result, (element) => element.name === 'df-pagination-input')[0];
      for (const name of ['inputPrefixLabel', 'inputSuffixLabel']) {
        const binding = element.inputs.find((input) => input.name === name)?.value;
        assert.ok(binding instanceof ASTWithSource);
        const value = runInNewContext(binding.source!, {
          ready: true,
          title: 'Tom & Jerry',
          dfPaginationInputSuffixLabel: (label: string) => () => label
        });
        assert.equal(name === 'inputSuffixLabel' ? value(10) : value, expected);
      }
      assert.equal(migrate(result), result);
    }
  });

  it('replaces template-context reads using decoded label and host-input expression spans', () => {
    for (const attributes of [
      '[collectionSize]="ready &amp;&amp; total" [pageSize]="10" [page]="current"',
      'collectionSize="{{ ready &amp;&amp; total }}" pageSize="{{ size }}" page="{{ current }}"'
    ]) {
      const result = paginationMigration.migrateTemplate!(`<ngb-pagination ${attributes} aria-label="Pages">
<ng-template ngbPaginationPages let-page let-pages="pages">
<label>{{ '&amp;' }} {{ pages.length }} / {{ page }}</label><input [value]="page" />
<span>of {{ pages.length }}</span></ng-template></ngb-pagination>`);
      assert.equal(parseTemplate(result.content, 'entity-context.html').errors, null);
      const element = findTemplateElements(result.content, (element) => element.name === 'df-pagination-input')[0];
      const binding = element.inputs.find((input) => input.name === 'inputPrefixLabel')?.value;
      assert.ok(binding instanceof ASTWithSource);
      const code = ts.transpileModule(
        `class Helpers { ${result.componentMembers!.map((member) => member.declaration).join('\n')} }`,
        {}
      ).outputText;
      const helpers = runInNewContext(`${code}\nnew Helpers()`);
      assert.equal(
        runInNewContext(binding.source!, {
          ready: true,
          total: 100,
          size: 10,
          current: 2,
          dfPaginationInputPageCount: helpers.dfPaginationInputPageCount
        }),
        '& 10 / 2'
      );
    }
  });

  it('preserves decoded entities in bound and interpolated translation directives', () => {
    for (const attribute of [
      `[translate]="ready &amp;&amp; 'Tom &amp; Jerry'"`,
      `translate="{{ ready &amp;&amp; 'Tom &amp; Jerry' }}"`
    ]) {
      const result = migrate(`<ngb-pagination [collectionSize]="100" aria-label="Pages">
<ng-template ngbPaginationPages let-page let-pages="pages">
<label ${attribute} [translateParams]="{ label: 'A &amp; B', count: pages.length }"></label>
<input [value]="page" /><span translate="SUFFIX"></span>
</ng-template></ngb-pagination>`);
      assert.equal(parseTemplate(result, 'entity-translation-directives.html').errors, null);
      const element = findTemplateElements(result, (element) => element.name === 'df-pagination-input')[0];
      const binding = element.inputs.find((input) => input.name === 'inputPrefixLabel')?.value;
      assert.ok(binding instanceof ASTWithSource);
      assert.ok(binding.source!.includes("ready && 'Tom & Jerry'"));
      assert.ok(binding.source!.includes("label: 'A & B'"));
      assert.match(binding.source!, /count: dfPaginationInputPageCount/);
    }
  });

  it('keeps null guards and dynamic whitespace when simplifying concatenated labels', () => {
    const result = migrate(`<ngb-pagination [collectionSize]="100" aria-label="Pages">
<ng-template ngbPaginationPages let-page let-pages="pages">
<label>Page</label><input [value]="page" />
<span>
  of {{ optionalLabel }}
</span>
</ng-template></ngb-pagination>`);
    const binding = result.match(/\[inputSuffixLabel\]="([^"]+)"/)![1];
    for (const optionalLabel of [null, undefined, 'two', '  two  ']) {
      const suffix: (pageCount: number) => string = runInNewContext(binding, {
        dfPaginationInputSuffixLabel: (label: string) => () => label,
        optionalLabel
      });
      assert.equal(suffix(10), 'of ' + (optionalLabel ?? ''));
    }
    assert.equal(parseTemplate(result, 'nullable-label.html').errors, null);
  });

  it('preserves custom count-dependent suffixes instead of generating snapshot callbacks', () => {
    for (const suffix of [
      "{{ 'COMMON.PAGINATION.OF_ITEMS' | translate: { totalNumberOfPages: pages.length } }}",
      "{{ 'COUNT' | translate }} {{ pages?.length }}",
      'total: {{ pages.length }}'
    ]) {
      const original = `<ngb-pagination [collectionSize]="total" aria-label="Pages">
<ng-template ngbPaginationPages let-page let-pages="pages">
<label>{{ 'PAGE' | translate }}</label><input [value]="page" /><span>${suffix}</span>
</ng-template></ngb-pagination>`;
      const result = paginationMigration.migrateTemplate!(original);
      assert.ok(result.content.includes(original));
      assert.match(result.content, /pagination\.input-labels/);
      assert.doesNotMatch(
        result.content,
        /<df-pagination-input|dfPaginationInputSuffixLabel|dfPaginationInputPageCount/
      );
      assert.deepEqual(result.componentMembers, []);
      assert.deepEqual(result.standaloneImports, []);
      assert.equal(migrate(result.content), result.content);
    }
  });

  it('migrates single-input templates without labels and with conditional or localized labels', () => {
    for (const body of [
      '<input [value]="page" />',
      '@if (canEdit) { <label>Page</label><input /><span>of {{ pages.length }}</span> }',
      '<label i18n>Page</label><input /><span>of {{ pages.length }}</span>',
      '<label>Page</label><input />',
      '<input /><span>of {{ pages.length }}</span>'
    ]) {
      const result = migrate(`<ngb-pagination [collectionSize]="100" aria-label="Pages">
<ng-template ngbPaginationPages let-page let-pages="pages">${body}</ng-template></ngb-pagination>`);
      assert.match(result, /<df-pagination-input/);
      assert.doesNotMatch(result, /pagination\.custom-template/);
      assert.equal(parseTemplate(result, 'single-input.html').errors, null);
      assert.equal(migrate(result), result);
    }
  });

  it('preserves form controls, local aliases, and label interactions', () => {
    for (const template of [
      '<label>Page</label><input [formControl]="control" /><span>of {{ pages.length }}</span>',
      '<label (click)="track()">Page</label><input /><span>of {{ pages.length }}</span>',
      '<label>Page</label><input /><span>{{ pages[0] }}</span>',
      '<label>Page</label><input /><span>{{ local }}</span>'
    ]) {
      const original = `<ngb-pagination [collectionSize]="100"><ng-template ngbPaginationPages let-page let-pages="pages" let-local="extra">${template}</ng-template></ngb-pagination>`;
      const result = migrate(original);
      assert.ok(result.includes(original), template);
      assert.match(result, /pagination\.custom-template/);
    }
  });

  it('preserves ambiguous input counts and alternate conditional content', () => {
    for (const body of [
      '<input /><input />',
      '@if (canEdit) { <input /> } @else { <span>Read only</span> }',
      '<label>Page</label>'
    ]) {
      const original = `<ngb-pagination [collectionSize]="100" aria-label="Pages">
<ng-template ngbPaginationPages>${body}</ng-template></ngb-pagination>`;
      const result = migrate(original);
      assert.ok(result.includes(original));
      assert.match(result, /pagination\.custom-template/);
      assert.match(result, /Prefer migrating to df-pagination-input/);
      assert.equal(migrate(result), result);
    }
  });

  it('retains localized prefix meaning, description, ID, and decoded text', () => {
    const result = migrate(`<ngb-pagination [collectionSize]="100" aria-label="Pages">
<ng-template ngbPaginationPages let-page let-pages="pages">
<label i18n="pager|Page input label@@pagination.page">Page &amp; item</label>
<input [value]="page" />
</ng-template></ngb-pagination>`);
    assert.ok(result.includes('inputPrefixLabel="Page &amp; item"'));
    assert.ok(result.includes('i18n-inputPrefixLabel="pager|Page input label@@pagination.page"'));
    assert.equal(parseTemplate(result, 'localized-prefix.html').errors, null);
    assert.equal(migrate(result), result);
  });

  it('preserves static and bound custom form bindings without generating input helpers', () => {
    for (const binding of [
      'formControlName="page"',
      '[formControlName]="controlName"',
      '[formControl]="control"',
      'ngModel',
      '[(ngModel)]="current"',
      '[formField]="pageField"',
      'formField="pageField"'
    ]) {
      const original = `<ngb-pagination [collectionSize]="100" aria-label="Pages">
<ng-template ngbPaginationPages let-page let-pages="pages">
<label>{{ pages.length }}</label><input ${binding} /><span>of {{ pages.length }}</span>
</ng-template></ngb-pagination>`;
      const result = paginationMigration.migrateTemplate!(original);
      assert.ok(result.content.includes(original), binding);
      assert.match(result.content, /pagination\.custom-template/);
      assert.deepEqual(result.standaloneImports, []);
      assert.deepEqual(result.componentMembers, []);
      assert.equal(migrate(result.content), result.content);
    }
  });

  it('preserves wrapper and label bindings, attributes, and custom directives', () => {
    for (const body of [
      '<div [hidden]="!canEdit"><label>Page</label><input /><span>of {{ pages.length }}</span></div>',
      '<div hidden><label>Page</label><input /><span>of {{ pages.length }}</span></div>',
      '<div [class]="classes"><label>Page</label><input /><span>of {{ pages.length }}</span></div>',
      '<div appVisibility><label>Page</label><input /><span>of {{ pages.length }}</span></div>',
      '<div [appVisibility]="canEdit"><label>Page</label><input /><span>of {{ pages.length }}</span></div>',
      '<label [title]="help">Page</label><input /><span>of {{ pages.length }}</span>',
      '<label [attr.translate]="prefix">Page</label><input /><span>of {{ pages.length }}</span>',
      '<label>Page</label><input /><span appSuffix>of {{ pages.length }}</span>'
    ]) {
      const original = `<ngb-pagination [collectionSize]="100" aria-label="Pages">
<ng-template ngbPaginationPages let-page let-pages="pages">${body}</ng-template></ngb-pagination>`;
      const result = paginationMigration.migrateTemplate!(original);
      assert.ok(result.content.includes(original), body);
      assert.match(result.content, /pagination\.custom-template/);
      assert.deepEqual(result.standaloneImports, []);
      assert.deepEqual(result.componentMembers, []);
      assert.equal(migrate(result.content), result.content);
    }
  });

  it('removes obsolete custom-template TODOs when an input template becomes supported', () => {
    const result = migrate(`<!-- TODO(df-migration pagination.custom-template): Previous preservation note. -->
<ngb-pagination [collectionSize]="100" aria-label="Pages">
<ng-template ngbPaginationPages let-page let-pages="pages">
<label>Page</label><input /><span>of {{ pages.length }}</span>
</ng-template></ngb-pagination>`);
    assert.match(result, /<df-pagination-input/);
    assert.doesNotMatch(result, /pagination\.custom-template/);
    assert.equal(migrate(result), result);
  });

  it('does not rename selection on explicit component fields or shadowed template references', () => {
    const explicit = migrate(`<ngb-pagination #pager [collectionSize]="100" aria-label="Pages" />
<button (click)="pager.selectPage(2); this.pager.selectPage(3)">Select</button>`);
    assert.match(explicit, /pager\.select\(2\); this\.pager\.selectPage\(3\)/);
    for (const shadow of [
      '@for (pager of wrappers; track pager) { <button (click)="pager.selectPage(2)">Select</button> }',
      '<ng-template let-pager><button (click)="pager.selectPage(2)">Select</button></ng-template>',
      '@if (wrapper; as pager) { <button (click)="pager.selectPage(2)">Select</button> }',
      '@let pager = wrapper; <button (click)="pager.selectPage(2)">Select</button>'
    ]) {
      const result = migrate(`<ngb-pagination #pager [collectionSize]="100" aria-label="Pages" />${shadow}`);
      assert.ok(result.includes(shadow), shadow);
    }
  });

  it('renames selection in template bindings, let declarations, and control-flow expressions', () => {
    for (const expression of [
      '@let selectPage = pager.selectPage.bind(pager); <button (click)="selectPage(2)">Go</button>',
      '<span *ngIf="pager.selectPage"></span>',
      '<ng-template [ngIf]="pager.selectPage" (activate)="pager.selectPage(2)"></ng-template>',
      '@if (pager.selectPage) { <span></span> } @else if (pager.selectPage) { <span></span> }',
      '@for (select of [pager.selectPage]; track pager.selectPage) { <span></span> }',
      '@switch (pager.selectPage) { @case (pager.selectPage) { <span></span> } }',
      '@defer (when pager.selectPage; prefetch when pager.selectPage) { <span></span> }'
    ]) {
      const result = migrate(`<ngb-pagination #pager [collectionSize]="100" aria-label="Pages" />${expression}`);
      assert.ok(result.includes(expression.replaceAll('pager.selectPage', 'pager.select')), expression);
      assert.equal(parseTemplate(result, 'selection-expressions.html').errors, null);
      assert.equal(migrate(result), result);
    }
  });
});

describe('migrate-pagination schematic', () => {
  const runner = new SchematicTestRunner('schematics', require.resolve('../../collection.json'));
  let context: ComponentMigrationTestContext;

  beforeEach(() => {
    context = setupComponentMigrationTest(runner, __dirname);
  });

  afterEach(() => {
    cleanupComponentMigrationTest(context);
  });

  it('scans only pagination without editing application files', async () => {
    const before = context.tree.readContent('/mechanical-pagination.component.ts');
    await runner.runSchematic('migrate-pagination', { project: 'app', scan: true }, context.tree);
    assert.ok(context.logs.includes('pagination: 10 usages'));
    assert.ok(!context.logs.some((message) => message.startsWith('rating:')));
    assert.equal(context.tree.readContent('/mechanical-pagination.component.ts'), before);
    assert.ok(!context.tree.exists('/.df-migration/pagination/guide.md'));
  });

  it('migrates numbered pagination and removes redundant standalone legacy imports', async () => {
    await runner.runSchematic('migrate-pagination', { project: 'app' }, context.tree);
    const result = context.tree.readContent('/mechanical-pagination.component.ts');
    assert.match(result, /import \{ DfPagination \} from '@design-factory\/angular\/pagination'/);
    assert.match(result, /imports: \[DfPagination\]/);
    assert.doesNotMatch(result, /NgbPagination|ngb-pagination/);
    assert.match(result, /pagination\.page-range/);
    expectTestCaseOutputFile(context.tree, __dirname, 'mechanical-pagination.component.ts');
  });

  it('migrates page-entry templates alongside numbered pagination and removes legacy directive imports', async () => {
    await runner.runSchematic('migrate-pagination', { project: 'app' }, context.tree);
    const result = context.tree.readContent('/custom-pagination.component.ts');
    assert.match(result, /imports: \[DfPagination, DfPaginationInput\]/);
    assert.match(result, /pagination\.input-template/);
    assert.doesNotMatch(result, /ngbPaginationPages|<ng-template/);
    assert.match(result, /Review removed input hooks\/handlers: data-cy="pagination-input"/);
    assert.match(result, /<df-pagination-input/);
    assert.match(result, /<df-pagination #numberedPager aria-label="Numbered pages"/);
    expectTestCaseOutputFile(context.tree, __dirname, 'custom-pagination.component.ts');
  });

  it('removes redundant ngClass maps and suffix formatting whitespace in the complete schematic', async () => {
    await runner.runSchematic('migrate-pagination', { project: 'app' }, context.tree);
    const result = context.tree.readContent('/formatted-pagination.component.ts');
    assert.match(result, /<df-pagination\s/);
    assert.match(result, /<df-pagination-input\s/);
    assert.doesNotMatch(result, /ngClass|with-boundary-links|\\n/);
    assert.ok(result.includes('[inputSuffixLabel]="dfPaginationInputSuffixLabel(\'of \' + cmdOutputList.length)"'));
    expectTestCaseOutputFile(context.tree, __dirname, 'formatted-pagination.component.ts');
    await expectSchematicIdempotent(runner, 'migrate-pagination', context);
  });

  it('preserves translated pagination labels with a specific suffix callback TODO', async () => {
    const original = context.tree.readContent('/translated-pagination.component.html');
    await runner.runSchematic('migrate-pagination', { project: 'app' }, context.tree);
    const template = context.tree.readContent('/translated-pagination.component.html');
    const source = context.tree.readContent('/translated-pagination.component.ts');
    assert.match(template, /pagination\.input-labels/);
    assert.ok(template.includes(original.slice(original.indexOf('  <ngb-pagination'))));
    assert.match(template, /'COMMON\.PAGINATION\.PAGE' \| translate/);
    assert.match(template, /totalNumberOfPages: pages\.length/);
    assert.match(source, /imports: \[NgbPagination, NgbPaginationPages, PaginationTranslatePipe\]/);
    assert.doesNotMatch(source, /DfPaginationInput|dfPaginationInputSuffixLabel|dfPaginationInputPageCount/);
    expectTestCaseOutputFile(context.tree, __dirname, 'translated-pagination.component.html');
    expectTestCaseOutputFile(context.tree, __dirname, 'translated-pagination.component.ts');
    await expectSchematicIdempotent(runner, 'migrate-pagination', context);
  });

  it('migrates conditional localized page entry and records remaining behavioral adaptations', async () => {
    await runner.runSchematic('migrate-pagination', { project: 'app' }, context.tree);
    const result = context.tree.readContent('/conditional-pagination.component.ts');
    assert.match(result, /<df-pagination-input/);
    assert.match(result, /i18n-inputPrefixLabel="@@pagination.page"/);
    assert.match(result, /original conditions: pageSize === 1/);
    assert.match(result, /@@pagination.of/);
    assert.match(result, /pageCount/);
    assert.match(result, /\(pageChange\)="trackPaginationUse\(\)"/);
    assert.doesNotMatch(result, /NgbPagination|pagination\.custom-template/);
    expectTestCaseOutputFile(context.tree, __dirname, 'conditional-pagination.component.ts');
    await expectSchematicIdempotent(runner, 'migrate-pagination', context);
  });

  it('keeps legacy imports and queries for preserved forms and wrapper behavior', async () => {
    context.tree.overwrite(
      '/mechanical-pagination.component.ts',
      `
import { Component, ViewChild } from '@angular/core';
import { NgbPagination, NgbPaginationPages } from '@ng-bootstrap/ng-bootstrap';
@Component({
  template: \`<ngb-pagination #formPager [collectionSize]="100" aria-label="Pages">
    <ng-template ngbPaginationPages let-page let-pages="pages">
      <label>Page</label><input formControlName="page" /><span>of {{ pages.length }}</span>
    </ng-template>
  </ngb-pagination>
  <ngb-pagination #hiddenPager [collectionSize]="100" aria-label="Pages">
    <ng-template ngbPaginationPages let-page let-pages="pages">
      <div [hidden]="!canEdit"><label>Page</label><input /><span>of {{ pages.length }}</span></div>
    </ng-template>
  </ngb-pagination>\`,
  imports: [NgbPagination, NgbPaginationPages]
})
export class PreservedInputPagination {
  canEdit = false;
  @ViewChild('formPager', { read: NgbPagination }) pager!: NgbPagination;
  select() { this.pager.selectPage(2); }
}`
    );
    await runner.runSchematic('migrate-pagination', { project: 'app' }, context.tree);
    const result = context.tree.readContent('/mechanical-pagination.component.ts');
    assert.equal((result.match(/pagination\.custom-template/g) ?? []).length, 2);
    assert.match(result, /formControlName="page"/);
    assert.match(result, /<div \[hidden\]="!canEdit">/);
    assert.match(result, /imports: \[NgbPagination, NgbPaginationPages\]/);
    assert.match(result, /@ViewChild\('formPager', \{ read: NgbPagination \}\) pager!: NgbPagination/);
    assert.match(result, /this\.pager\.selectPage\(2\)/);
    assert.doesNotMatch(result, /@design-factory\/angular\/pagination|<df-pagination|protected dfPaginationInput/);
    await expectSchematicIdempotent(runner, 'migrate-pagination', context);
  });

  it('updates the declaring NgModule and external non-standalone template', async () => {
    await runner.runSchematic('migrate-pagination', { project: 'app' }, context.tree);
    const module = context.tree.readContent('/non-standalone-pagination.module.ts');
    assert.match(module, /imports: \[DfPagination\]/);
    assert.doesNotMatch(module, /\bPaginationModule\b|@ng-bootstrap/);
    assert.match(context.tree.readContent('/non-standalone-pagination.component.html'), /<df-pagination/);
    assert.doesNotMatch(context.tree.readContent('/non-standalone-pagination.component.ts'), /imports:/);
    expectTestCaseOutputFile(context.tree, __dirname, 'non-standalone-pagination.component.html');
    expectTestCaseOutputFile(context.tree, __dirname, 'non-standalone-pagination.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'non-standalone-pagination.module.ts');
  });

  it('marks aliased behavioral configuration and writes the migration guide', async () => {
    await runner.runSchematic('migrate-pagination', { project: 'app' }, context.tree);
    assert.match(context.tree.readContent('/config-pagination.ts'), /pagination\.config\): \[human\]/);
    assert.match(context.tree.readContent('/config-pagination.ts'), /config\.pageSize = 25/);
    expectTestCaseOutputFile(context.tree, __dirname, 'config-pagination.ts');
    const guide = context.tree.readContent('/.df-migration/pagination/guide.md');
    assert.deepEqual(
      [...guide.matchAll(/^### `(pagination\.[^`]+)`/gm)].map((match) => match[1]),
      [
        'pagination.review',
        'pagination.aria-label',
        'pagination.page-range',
        'pagination.input-template',
        'pagination.input-labels',
        'pagination.custom-template',
        'pagination.programmatic-api',
        'pagination.config',
        'pagination.style'
      ]
    );
  });

  it('documents every generated TODO code and generates every documented TODO code', async () => {
    const source = context.tree.readContent('/mechanical-pagination.component.ts');
    context.tree.overwrite(
      '/mechanical-pagination.component.ts',
      source.replace('NgbPagination, NgbPaginationModule', 'NgbPagination, NgbPaginationModule, NgbPaginationNumber') +
        `
@Component({
  template: '<ngb-pagination [collectionSize]="100"><ng-template ngbPaginationNumber>Custom</ng-template></ngb-pagination>',
  styles: 'ngb-pagination .page-link { color: red; }',
  imports: [NgbPagination, NgbPaginationNumber]
})
export class ReviewPagination {}
`
    );
    await runner.runSchematic('migrate-pagination', { project: 'app' }, context.tree);
    const guide = context.tree.readContent('/.df-migration/pagination/guide.md');
    const documented = [...guide.matchAll(/^### `(pagination\.[^`]+)`/gm)].map((match) => match[1]).sort();
    const generated = new Set(
      context.tree.files
        .filter((file) => !file.startsWith('/.df-migration/'))
        .flatMap((file) =>
          [...context.tree.readContent(file).matchAll(/TODO\(df-migration (pagination\.[^)]+)\)/g)].map(
            (match) => match[1]
          )
        )
    );
    assert.deepEqual([...generated].sort(), documented);
  });

  it('migrates aliased TypeScript query tokens while ignoring shadowed local identifiers', async () => {
    context.tree.overwrite(
      '/mechanical-pagination.component.ts',
      `
import { Component, ViewChild } from '@angular/core';
import { NgbPagination as Pager } from '@ng-bootstrap/ng-bootstrap/pagination';
@Component({
  template: '<ngb-pagination aria-label="Pages" [collectionSize]="100"></ngb-pagination>',
  imports: [Pager]
})
export class QueryPagination {
  @ViewChild(Pager) pagination!: Pager;
  select() { this.pagination.selectPage(2); }
}
export function shadowed(Pager: number) { return Pager; }
`
    );
    await runner.runSchematic('migrate-pagination', { project: 'app' }, context.tree);
    const result = context.tree.readContent('/mechanical-pagination.component.ts');
    assert.match(result, /@ViewChild\(DfPagination\) pagination!: DfPagination/);
    assert.match(result, /pagination\.programmatic-api/);
    assert.match(result, /this\.pagination\.select\(2\)/);
    assert.match(result, /shadowed\(Pager: number\) \{ return Pager; \}/);
    assert.doesNotMatch(result, /@ng-bootstrap/);
    const parsed = ts.transpileModule(result, {
      reportDiagnostics: true,
      compilerOptions: { target: ts.ScriptTarget.ESNext }
    });
    assert.equal(parsed.diagnostics?.length ?? 0, 0);
  });

  it('preserves legacy query tokens for custom templates', async () => {
    context.tree.overwrite(
      '/mechanical-pagination.component.ts',
      `
import { Component, ViewChild } from '@angular/core';
import { NgbPagination } from '@ng-bootstrap/ng-bootstrap';
@Component({
  template: '<ngb-pagination [collectionSize]="100"><ng-template ngbPaginationPages>Custom</ng-template></ngb-pagination>',
  imports: [NgbPagination]
})
export class CustomQueryPagination {
  @ViewChild(NgbPagination) pagination!: NgbPagination;
}
`
    );
    await runner.runSchematic('migrate-pagination', { project: 'app' }, context.tree);
    const result = context.tree.readContent('/mechanical-pagination.component.ts');
    assert.match(result, /@ViewChild\(NgbPagination\) pagination!: NgbPagination/);
    assert.match(result, /pagination\.programmatic-api/);
    assert.doesNotMatch(result, /import \{ DfPagination \}/);
  });

  it('migrates input queries and imperative selection without renaming application wrappers', async () => {
    context.tree.overwrite(
      '/mechanical-pagination.component.ts',
      `
import { Component, ViewChild, viewChild } from '@angular/core';
import { NgbPagination, NgbPaginationPages } from '@ng-bootstrap/ng-bootstrap';
@Component({
  template: \`<ngb-pagination [collectionSize]="100" aria-label="Pages">
    <ng-template ngbPaginationPages let-page let-pages="pages">
      <label>Page</label><input [value]="page" (blur)="selectPage(1)" /><span>of {{ pages.length }}</span>
    </ng-template>
  </ngb-pagination>\`,
  imports: [NgbPagination, NgbPaginationPages]
})
export class InputQueryPagination {
  @ViewChild(NgbPagination) pager!: NgbPagination;
  requiredPager = viewChild.required(NgbPagination);
  selectPage(page: number) { this.pager?.selectPage(page); this.requiredPager().selectPage(page); }
}`
    );
    await runner.runSchematic('migrate-pagination', { project: 'app' }, context.tree);
    const result = context.tree.readContent('/mechanical-pagination.component.ts');
    assert.match(result, /@ViewChild\(DfPaginationInput\) pager!: DfPaginationInput/);
    assert.match(result, /viewChild\.required\(DfPaginationInput\)/);
    assert.match(result, /this\.pager\?\.select\(page\)/);
    assert.match(result, /this\.requiredPager\(\)\.select\(page\)/);
    assert.match(result, /selectPage\(page: number\)/);
    assert.doesNotMatch(result, /@ng-bootstrap/);
    await expectSchematicIdempotent(runner, 'migrate-pagination', context);
  });

  it('disambiguates mixed variants using string queries and preserves an ambiguous token query', async () => {
    context.tree.overwrite(
      '/mechanical-pagination.component.ts',
      `
import { Component, ViewChild, viewChild } from '@angular/core';
import { NgbPagination, NgbPaginationPages } from '@ng-bootstrap/ng-bootstrap';
@Component({
  template: \`<ngb-pagination #numberedPager [collectionSize]="100" aria-label="Pages" />
  <ngb-pagination #inputPager [collectionSize]="100" aria-label="Pages">
    <ng-template ngbPaginationPages let-page let-pages="pages">
      <label>Page</label><input [value]="page" /><span>of {{ pages.length }}</span>
    </ng-template>
  </ngb-pagination>\`,
  imports: [NgbPagination, NgbPaginationPages]
})
export class MixedQueries {
  @ViewChild('inputPager') input!: NgbPagination;
  numbered = viewChild.required<NgbPagination>('numberedPager');
  @ViewChild(NgbPagination) ambiguous!: NgbPagination;
  select() { this.input.selectPage(2); this.numbered().selectPage(2); this.ambiguous.selectPage(2); }
}`
    );
    await runner.runSchematic('migrate-pagination', { project: 'app' }, context.tree);
    const result = context.tree.readContent('/mechanical-pagination.component.ts');
    assert.match(result, /@ViewChild\('inputPager'\) input!: DfPaginationInput/);
    assert.match(result, /viewChild\.required<DfPagination>\('numberedPager'\)/);
    assert.match(result, /@ViewChild\(NgbPagination\) ambiguous!: NgbPagination/);
    assert.match(result, /this\.input\.select\(2\); this\.numbered\(\)\.select\(2\); this\.ambiguous\.selectPage\(2\)/);
  });

  it('migrates query read tokens together with types and selection calls for each resolved variant', async () => {
    context.tree.overwrite(
      '/mechanical-pagination.component.ts',
      `
import { Component, ViewChild, viewChild } from '@angular/core';
import { NgbPagination as Pager, NgbPaginationPages } from '@ng-bootstrap/ng-bootstrap';
@Component({
  template: \`<ngb-pagination #numberedPager [collectionSize]="100" aria-label="Pages" />
  <ngb-pagination #inputPager [collectionSize]="100" aria-label="Pages">
    <ng-template ngbPaginationPages let-page let-pages="pages">
      <label>Page</label><input [value]="page" /><span>of {{ pages.length }}</span>
    </ng-template>
  </ngb-pagination>\`,
  imports: [Pager, NgbPaginationPages]
})
export class ReadQueries {
  @ViewChild('numberedPager', { read: Pager }) numbered!: Pager;
  input = viewChild.required<Pager, Pager>('inputPager', { 'read': Pager });
  select() { this.numbered.selectPage(2); this.input().selectPage(3); }
}`
    );
    await runner.runSchematic('migrate-pagination', { project: 'app' }, context.tree);
    const result = context.tree.readContent('/mechanical-pagination.component.ts');
    assert.match(result, /@ViewChild\('numberedPager', \{ read: DfPagination \}\) numbered!: DfPagination/);
    assert.match(
      result,
      /viewChild\.required<DfPaginationInput, DfPaginationInput>\('inputPager', \{ 'read': DfPaginationInput \}\)/
    );
    assert.match(result, /this\.numbered\.select\(2\); this\.input\(\)\.select\(3\)/);
    assert.doesNotMatch(result, /@ng-bootstrap/);
    await expectSchematicIdempotent(runner, 'migrate-pagination', context);
  });

  it('preserves complete query declarations and selection calls when their targets or read tokens are unresolved', async () => {
    context.tree.overwrite(
      '/mechanical-pagination.component.ts',
      `
import { Component, ViewChild } from '@angular/core';
import { NgbPagination } from '@ng-bootstrap/ng-bootstrap';
@Component({
  template: \`<ngb-pagination #migrated [collectionSize]="100" aria-label="Pages" />
  <ngb-pagination #preserved [collectionSize]="100"><ng-template ngbPaginationNumber>Custom</ng-template></ngb-pagination>\`,
  imports: [NgbPagination]
})
export class UnresolvedReadQueries {
  @ViewChild('preserved', { read: NgbPagination }) preserved!: NgbPagination;
  @ViewChild('missing', { read: NgbPagination }) missing!: NgbPagination;
  @ViewChild('migrated', { read: (NgbPagination) }) indirect!: NgbPagination;
  select() { this.preserved.selectPage(2); this.missing.selectPage(2); this.indirect.selectPage(2); }
}`
    );
    await runner.runSchematic('migrate-pagination', { project: 'app' }, context.tree);
    const result = context.tree.readContent('/mechanical-pagination.component.ts');
    assert.match(result, /@ViewChild\('preserved', \{ read: NgbPagination \}\) preserved!: NgbPagination/);
    assert.match(result, /@ViewChild\('missing', \{ read: NgbPagination \}\) missing!: NgbPagination/);
    assert.match(result, /@ViewChild\('migrated', \{ read: \(NgbPagination\) \}\) indirect!: NgbPagination/);
    assert.match(
      result,
      /this\.preserved\.selectPage\(2\); this\.missing\.selectPage\(2\); this\.indirect\.selectPage\(2\)/
    );
    assert.match(result, /pagination\.programmatic-api/);
    await expectSchematicIdempotent(runner, 'migrate-pagination', context);
  });

  it('does not infer a variant for a string query pointing outside pagination', async () => {
    context.tree.overwrite(
      '/mechanical-pagination.component.ts',
      `
import { Component, ViewChild } from '@angular/core';
import { NgbPagination } from '@ng-bootstrap/ng-bootstrap';
@Component({
  template: '<ngb-pagination [collectionSize]="100" aria-label="Pages" /><div #other></div>',
  imports: [NgbPagination]
})
export class OtherQueryPagination {
  @ViewChild('other', { read: NgbPagination }) pager!: NgbPagination;
  select() { this.pager.selectPage(2); }
}`
    );
    await runner.runSchematic('migrate-pagination', { project: 'app' }, context.tree);
    const result = context.tree.readContent('/mechanical-pagination.component.ts');
    assert.match(result, /<df-pagination /);
    assert.match(result, /@ViewChild\('other', \{ read: NgbPagination \}\) pager!: NgbPagination/);
    assert.match(result, /this\.pager\.selectPage\(2\)/);
    await expectSchematicIdempotent(runner, 'migrate-pagination', context);
  });

  it('adds collision-free helpers to every owner of a shared external input template', async () => {
    context.tree.overwrite(
      '/non-standalone-pagination.component.html',
      `
<ngb-pagination [collectionSize]="total" [pageSize]="size" [(page)]="page" aria-label="Pages">
  <ng-template ngbPaginationPages let-page let-pages="pages">
    <span>{{ 'PAGE' | translate }} {{ pages.length }}</span><input [value]="page" id="page-input" />
    <span>{{ 'OF' | translate }}</span>
  </ng-template>
</ngb-pagination>`
    );
    context.tree.overwrite(
      '/non-standalone-pagination.component.ts',
      `
import { Component } from '@angular/core';
import { NgbPagination } from '@ng-bootstrap/ng-bootstrap';
@Component({ standalone: false, templateUrl: './non-standalone-pagination.component.html' })
export class NonStandalonePaginationComponent {
  total = 100; size = 10; page = 1;
  protected dfPaginationInputSuffixLabel() { return 'existing'; }
}
@Component({ templateUrl: './non-standalone-pagination.component.html', imports: [NgbPagination] })
export class OtherOwner {
  total = 100; size = 10; page = 1;
  protected dfPaginationInputPageCount() { return 42; }
}`
    );
    await runner.runSchematic('migrate-pagination', { project: 'app' }, context.tree);
    const result = context.tree.readContent('/non-standalone-pagination.component.ts');
    const template = context.tree.readContent('/non-standalone-pagination.component.html');
    assert.match(template, /dfPaginationInputSuffixLabel1/);
    assert.match(template, /dfPaginationInputPageCount1/);
    assert.equal((result.match(/protected dfPaginationInputSuffixLabel1/g) ?? []).length, 2);
    assert.equal((result.match(/protected dfPaginationInputPageCount1/g) ?? []).length, 2);
    assert.match(context.tree.readContent('/non-standalone-pagination.module.ts'), /imports: \[DfPaginationInput\]/);
    assert.equal(ts.transpileModule(result, { reportDiagnostics: true }).diagnostics?.length ?? 0, 0);
    await expectSchematicIdempotent(runner, 'migrate-pagination', context);
  });

  it('preserves broad modules, shared imports, re-exports, and indirect scopes', async () => {
    context.tree.overwrite(
      '/mechanical-pagination.component.ts',
      `
import { Component } from '@angular/core';
import { NgbPagination, NgbModule } from '@ng-bootstrap/ng-bootstrap';
export const sharedImports = [NgbPagination];
export { NgbPagination };
@Component({
  template: '<ngb-pagination aria-label="Pages" [collectionSize]="100"></ngb-pagination>',
  imports: [NgbPagination, NgbModule]
})
export class DirectPagination {}
@Component({
  template: '<ngb-pagination aria-label="Pages" [collectionSize]="100"></ngb-pagination>',
  imports: sharedImports
})
export class IndirectPagination {}
`
    );
    await runner.runSchematic('migrate-pagination', { project: 'app' }, context.tree);
    const result = context.tree.readContent('/mechanical-pagination.component.ts');
    assert.match(result, /imports: \[NgbModule, DfPagination\]/);
    assert.match(result, /imports: sharedImports/);
    assert.match(result, /Component imports use an indirect value/);
    assert.match(result, /sharedImports = \[NgbPagination\]/);
    assert.match(result, /export \{ NgbPagination \}/);
    assert.match(result, /NgbModule/);
  });

  it('marks styles without changing selectors or declarations', async () => {
    context.tree.overwrite(
      '/mechanical-pagination.component.ts',
      `
import { Component } from '@angular/core';
import { NgbPagination } from '@ng-bootstrap/ng-bootstrap';
@Component({
  template: '<ngb-pagination aria-label="Pages" [collectionSize]="100"></ngb-pagination>',
  styles: 'ngb-pagination .page-link { color: red; } .unrelated { margin: 0; }',
  imports: [NgbPagination]
})
export class StyledPagination {}
`
    );
    await runner.runSchematic('migrate-pagination', { project: 'app' }, context.tree);
    const result = context.tree.readContent('/mechanical-pagination.component.ts');
    assert.match(result, /pagination\.style\): \[human\]/);
    assert.match(result, /ngb-pagination \.page-link \{ color: red; \}/);
    assert.match(result, /\.unrelated \{ margin: 0; \}/);
  });

  it('preserves escaped content and valid TypeScript in single- and double-quoted inline templates', async () => {
    const template = '<ngb-pagination [collectionSize]="100" />\n<span title="a\\b">Don\'t change</span>';
    for (const singleQuote of [true, false]) {
      const literal = ts
        .createPrinter()
        .printNode(
          ts.EmitHint.Expression,
          ts.factory.createStringLiteral(template, singleQuote),
          ts.createSourceFile('literal.ts', '', ts.ScriptTarget.Latest)
        );
      context.tree.overwrite(
        '/mechanical-pagination.component.ts',
        `
import { Component } from '@angular/core';
import { NgbPagination } from '@ng-bootstrap/ng-bootstrap';
@Component({ template: ${literal}, imports: [NgbPagination] })
export class QuotedPagination {}
`
      );
      await runner.runSchematic('migrate-pagination', { project: 'app' }, context.tree);
      const content = context.tree.readContent('/mechanical-pagination.component.ts');
      assert.equal(ts.transpileModule(content, { reportDiagnostics: true }).diagnostics?.length ?? 0, 0);
      const source = ts.createSourceFile('quoted.ts', content, ts.ScriptTarget.Latest, true);
      let migratedTemplate: string | undefined;
      function visit(node: ts.Node) {
        if (
          ts.isPropertyAssignment(node) &&
          node.name.getText(source) === 'template' &&
          ts.isStringLiteralLike(node.initializer)
        ) {
          migratedTemplate = node.initializer.text;
        }
        ts.forEachChild(node, visit);
      }
      visit(source);
      assert.ok(migratedTemplate?.includes('<df-pagination'));
      assert.ok(migratedTemplate?.endsWith(template.slice(template.indexOf('\n'))));
    }
    await expectSchematicIdempotent(runner, 'migrate-pagination', context);
  });

  it('is idempotent', async () => {
    await expectSchematicIdempotent(runner, 'migrate-pagination', context);
  });
});
