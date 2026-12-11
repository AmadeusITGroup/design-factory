import { describe, expect, it } from 'vitest';
import { resolvePackage, OUTPUT_DIRS } from './paths';

describe('resolvePackage', () => {
  it('returns angular when frontmatter package is "angular"', () => {
    expect(resolvePackage({ package: 'angular' })).toBe('angular');
  });

  it('defaults to design-factory when package is absent', () => {
    expect(resolvePackage({})).toBe('design-factory');
  });

  it('defaults to design-factory for any other value', () => {
    expect(resolvePackage({ package: 'something-else' })).toBe('design-factory');
  });

  it('exposes an output dir per package', () => {
    expect(OUTPUT_DIRS['design-factory']).toMatch(/projects\/design-factory\/\.ai$/);
    expect(OUTPUT_DIRS['angular']).toMatch(/projects\/angular\/components\/\.ai$/);
  });
});
