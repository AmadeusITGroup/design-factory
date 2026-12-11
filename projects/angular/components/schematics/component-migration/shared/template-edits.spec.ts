import assert from 'node:assert';
import { describe, it } from 'node:test';
import {
  applyTemplateEdits,
  editEndTagName,
  editStartTagName,
  findTemplateElements,
  TemplateEdit
} from './template-edits';

describe('applyTemplateEdits', () => {
  it('returns the template unchanged when there are no edits', () => {
    assert.equal(applyTemplateEdits('<div>content</div>', []), '<div>content</div>');
  });

  it('applies disjoint edits regardless of input order', () => {
    assert.equal(
      applyTemplateEdits('abcdefghij', [
        { start: 6, end: 8, text: 'YY' },
        { start: 2, end: 4, text: 'XX' }
      ]),
      'abXXefYYij'
    );
  });

  it('applies edits with touching endpoints', () => {
    assert.equal(
      applyTemplateEdits('abcdefghij', [
        { start: 2, end: 4, text: 'XX' },
        { start: 4, end: 6, text: 'YY' }
      ]),
      'abXXYYghij'
    );
  });

  it('applies zero-width edits at the same position in reverse array order', () => {
    assert.equal(
      applyTemplateEdits('XY', [
        { start: 1, end: 1, text: 'A-' },
        { start: 1, end: 1, text: 'B-' }
      ]),
      'XB-A-Y'
    );
  });

  it('throws a descriptive error for overlapping edits', () => {
    assert.throws(
      () =>
        applyTemplateEdits('abcdefghij', [
          { start: 2, end: 6, text: 'XX' },
          { start: 4, end: 8, text: 'YY' }
        ]),
      /Overlapping template edits: \[2, 6\).*\[4, 8\)/
    );
  });

  it('throws when one edit range is fully nested inside another', () => {
    assert.throws(
      () =>
        applyTemplateEdits('abcdefghij', [
          { start: 0, end: 10, text: 'OUTER' },
          { start: 2, end: 4, text: 'INNER' }
        ]),
      /Overlapping template edits/
    );
  });
});

describe('editStartTagName and editEndTagName', () => {
  function renameTag(template: string, from: string, to: string): string {
    const edits: TemplateEdit[] = [];
    for (const element of findTemplateElements(template, (candidate) => candidate.name === from)) {
      editStartTagName(element, to, edits);
      editEndTagName(element, to, edits);
    }
    return applyTemplateEdits(template, edits);
  }

  it('renames the start and end tags of an element with content', () => {
    assert.equal(renameTag('<old-tag a="1">text</old-tag>', 'old-tag', 'new-tag'), '<new-tag a="1">text</new-tag>');
  });

  it('renames a self-closing element once, since its end tag is its start tag', () => {
    assert.equal(renameTag('<old-tag a="1" />', 'old-tag', 'new-tag'), '<new-tag a="1" />');
  });

  it('renames self-closing and regular elements in the same template', () => {
    assert.equal(
      renameTag('<old-tag /><old-tag>text</old-tag>', 'old-tag', 'new-tag'),
      '<new-tag /><new-tag>text</new-tag>'
    );
  });
});
