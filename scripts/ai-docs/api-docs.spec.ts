import { describe, expect, it } from 'vitest';
import { renderComponentApi } from './api-docs';
import type { ApiDocEntry } from './api-docs';

const accordion: Record<string, ApiDocEntry> = {
  DfAccordion: {
    fileName: 'angular/components/src/accordion/accordion.ts',
    type: 'Component',
    className: 'DfAccordion',
    selector: 'df-accordion',
    description: '<p>An accordion container.</p>',
    since: { version: '22.0.0', description: '' },
    inputs: [
      { name: 'size', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'", description: '<p>The size.</p>' },
      {
        name: 'itemHeadingLevel',
        type: 'HeadingLevel',
        defaultValue: '2',
        description: '<p>The heading level.</p>',
        required: true
      }
    ],
    outputs: [{ name: 'itemShown', type: 'string', description: '<p>Fired when shown.</p>' }],
    methods: [
      {
        name: 'toggle',
        description: '<p>Toggle an item.</p>',
        args: [{ name: 'itemId', type: 'string', description: '' }],
        returnType: 'Promise<void>'
      }
    ],
    properties: []
  } as ApiDocEntry,
  DfAccordionConfig: {
    fileName: 'angular/components/src/accordion/accordion-config.ts',
    type: 'Configuration',
    className: 'DfAccordionConfig',
    description: '<p>Config for provideDfAccordionConfig.</p>',
    methods: [{ name: 'provideDfAccordionConfig', description: '', args: [], returnType: 'FactoryProvider' }],
    properties: [{ name: 'animated', type: 'boolean', description: '<p>Animate items.</p>' }]
  } as ApiDocEntry
};

describe('escapeCell — pipe escaping in table cells', () => {
  const unionDocs: Record<string, ApiDocEntry> = {
    DfUnion: {
      fileName: 'angular/components/src/union/union.ts',
      type: 'Component',
      className: 'DfUnion',
      selector: 'df-union',
      description: '<p>A union test component.</p>',
      inputs: [
        {
          name: 'addon',
          type: "'none' | 'icon' | 'number'",
          defaultValue: "'none'",
          description: '<p>Addon type.</p>'
        },
        {
          name: 'nullable',
          type: 'boolean | undefined',
          defaultValue: 'undefined',
          description: '<p>Nullable flag.</p>'
        }
      ],
      outputs: [{ name: 'changed', type: "EventEmitter<'a' | 'b'>", description: '<p>Changed.</p>' }],
      properties: [{ name: 'state', type: "'on' | 'off'", description: '<p>State.</p>' }]
    } as ApiDocEntry
  };

  const md = renderComponentApi('union', 'Union', unionDocs)!;

  it('escapes pipes in union-typed input type', () => {
    // Should NOT contain unescaped pipe flanked by spaces inside the type code span
    expect(md).not.toMatch(/`'none' \| 'icon'/);
    expect(md).toContain("'none' \\| 'icon' \\| 'number'");
  });

  it('escapes pipes in boolean | undefined input type', () => {
    expect(md).not.toMatch(/`boolean \| undefined`/);
    expect(md).toContain('boolean \\| undefined');
  });

  it('escapes pipes in output type', () => {
    expect(md).toContain("EventEmitter<'a' \\| 'b'>");
  });

  it('escapes pipes in property type', () => {
    expect(md).toContain("'on' \\| 'off'");
  });

  it('does not double-escape already-escaped content', () => {
    // The table rows for the union component should each have only escaped pipes
    const inputRows = md.split('\n').filter((l) => l.startsWith('| addon ') || l.startsWith('| nullable '));
    for (const row of inputRows) {
      // No unescaped pipe within the type backtick span
      expect(row).not.toMatch(/`[^`]+ \| [^`]+`/);
    }
  });
});

describe('renderComponentApi (enriched)', () => {
  const md = renderComponentApi('accordion', 'Accordion', accordion)!;

  it('renders the Since version', () => {
    expect(md).toContain('22.0.0');
  });

  it('renders a Methods section with signature', () => {
    expect(md).toContain('### Methods');
    expect(md).toContain('toggle');
    expect(md).toContain('Promise<void>');
  });

  it('strips HTML from descriptions', () => {
    expect(md).not.toContain('<p>');
    expect(md).toContain('An accordion container.');
  });

  it('includes Configuration entries (no selector) with their properties', () => {
    expect(md).toContain('DfAccordionConfig');
    expect(md).toContain('provideDfAccordionConfig');
    expect(md).toContain('animated');
  });

  it('marks a required input with "Yes" in the Required column', () => {
    const row = md.split('\n').find((l) => l.startsWith('| itemHeadingLevel '));
    expect(row).toBeDefined();
    // Required column is the third cell (Name | Type | Required | ...)
    expect(row!.split('|')[3].trim()).toBe('Yes');
  });

  it('leaves the Required column blank for an optional input', () => {
    const row = md.split('\n').find((l) => l.startsWith('| size '));
    expect(row).toBeDefined();
    // `size` has a union type with escaped pipes, so assert on the marker rather than
    // splitting into cells: an optional input must not carry the "Yes" Required marker.
    expect(row).not.toContain('| Yes |');
  });
});
