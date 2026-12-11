import assert from 'node:assert';
import { describe, it } from 'node:test';
import { migrateLegacyStyleSelectors } from './style-todos';

function migrate(content: string, componentId = 'generic') {
  return migrateLegacyStyleSelectors(
    { content, filePath: 'styles.scss', inline: false },
    {
      componentId,
      classes: new Set(['legacy']),
      attributes: new Set(['legacyAttribute']),
      elements: new Set(['legacy-element'])
    }
  );
}

function migrateWithClassPrefix(content: string) {
  return migrateLegacyStyleSelectors(
    { content, filePath: 'styles.scss', inline: false },
    {
      componentId: 'generic',
      classes: new Set(['legacy']),
      classPrefixes: new Set(['legacy-'])
    }
  );
}

describe('component migration style TODOs', () => {
  it('matches exact class, attribute, and element selectors in CSS and nested SCSS', () => {
    const input = [
      '.legacy, [legacyAttribute], legacy-element { color: red; }',
      '.legacy-suffix, [data-legacyAttribute], app-legacy-element { color: blue; }',
      '.parent {',
      '  & > .legacy { color: green; }',
      '}'
    ].join('\n');

    const result = migrate(input);

    assert.equal(result.changes, 2);
    assert.equal(result.content.match(/TODO\(df-migration generic\.style\)/g)?.length, 2);
    assert.match(result.content, /uses \.legacy, \[legacyAttribute\], legacy-element/);
    assert.doesNotMatch(result.content, /uses \.legacy-suffix/);
  });

  it('matches HTML attribute and element names case-insensitively without normalizing class names', () => {
    const result = migrate('[legacyattribute], [LEGACYATTRIBUTE], LEGACY-ELEMENT, .LEGACY { color: red; }');

    assert.equal(result.changes, 1);
    assert.match(result.content, /uses \[legacyattribute\], \[LEGACYATTRIBUTE\], LEGACY-ELEMENT/);
    assert.doesNotMatch(result.content, /uses [^\n]*\.LEGACY/);
  });

  it('matches legacy class prefixes without matching similar unrelated classes', () => {
    const result = migrateWithClassPrefix(
      '.legacy-outline-success, .legacy-outline-custom, .legacyish { color: red; }'
    );

    assert.equal(result.changes, 1);
    assert.match(result.content, /uses \.legacy-outline-success, \.legacy-outline-custom/);
    assert.doesNotMatch(result.content, /uses [^\n]*\.legacyish/);
  });

  it('keeps adjacent component TODOs and does not duplicate them on repeated runs', () => {
    const input = '.legacy { color: red; }\n';
    const first = migrate(input, 'first').content;
    const second = migrate(first, 'second').content;
    const repeated = migrate(second, 'first');

    assert.equal(repeated.changes, 0);
    assert.equal(repeated.content, second);
    assert.equal(second.match(/TODO\(df-migration (?:first|second)\.style\)/g)?.length, 2);
  });

  it('leaves malformed stylesheets and selectors unchanged', () => {
    const malformedStylesheet = '.legacy { color: red;';
    const malformedSelector = '.legacy:not( { color: red; }';

    assert.deepEqual(migrate(malformedStylesheet), { content: malformedStylesheet, changes: 0 });
    assert.deepEqual(migrate(malformedSelector), { content: malformedSelector, changes: 0 });
  });
});
