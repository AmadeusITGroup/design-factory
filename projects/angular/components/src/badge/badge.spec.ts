import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { DfBadge } from './badge';

describe('DfBadge', () => {
  it('exposes the documented input defaults', async () => {
    const fixture = TestBed.createComponent(DfBadge);
    await fixture.whenStable();

    expect(fixture.componentInstance.type()).toBe('info');
    expect(fixture.componentInstance.size()).toBe('md');
    expect(fixture.componentInstance.appearance()).toBe('solid');
  });

  it('renders the decorative dot only for the dot appearance', async () => {
    const fixture = TestBed.createComponent(DfBadge);
    const badge = fixture.nativeElement as HTMLElement;

    expect(badge.querySelector('.df-badge-dot-indicator')).toBeNull();

    fixture.componentRef.setInput('appearance', 'dot');
    await fixture.whenStable();

    const dot = badge.querySelector('.df-badge-dot-indicator');
    expect(dot).not.toBeNull();
    expect(dot?.tagName).toBe('SPAN');
    expect(dot?.getAttribute('aria-hidden')).toBe('true');
  });
});
