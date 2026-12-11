import { describe, expect, it } from 'vitest';
import { resolveReplacementSlug, deprecationBanner } from './helpers';

describe('resolveReplacementSlug', () => {
  it('strips -deprecated by default', () => {
    expect(resolveReplacementSlug('button-deprecated', {})).toBe('button');
  });

  it('honors replacedBy override', () => {
    expect(resolveReplacementSlug('navbar-deprecated', { replacedBy: 'topnav' })).toBe('topnav');
  });

  it('does not infer a replacement when replacedBy is explicitly null', () => {
    expect(resolveReplacementSlug('table-deprecated', { replacedBy: null })).toBeNull();
  });
});

describe('deprecationBanner', () => {
  const banner = deprecationBanner('Button', { title: 'Button', slug: 'button' });

  it('marks the component CRITICAL and deprecated', () => {
    expect(banner).toContain('CRITICAL');
    expect(banner.toLowerCase()).toContain('deprecated');
  });

  it('names the angular package as a text reference, not a relative link', () => {
    expect(banner).toContain('@design-factory/angular');
    expect(banner).toContain('.ai/docs/components/button/');
    expect(banner).not.toMatch(/\]\(\.\.\//); // no relative markdown link
  });
});
