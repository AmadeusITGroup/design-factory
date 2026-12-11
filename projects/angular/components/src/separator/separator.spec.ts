import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { DfSeparator } from './separator';

describe('DfSeparator', () => {
  it('renders horizontal separator with default ARIA and classes', async () => {
    const fixture = TestBed.createComponent(DfSeparator);
    await fixture.whenStable();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.classList.contains('df-separator')).toBe(true);
    expect(element.classList.contains('df-separator-horizontal')).toBe(true);
    expect(element.classList.contains('df-separator-vertical')).toBe(false);
    expect(element.getAttribute('role')).toBe('separator');
    expect(element.getAttribute('aria-orientation')).toBe('horizontal');
  });

  it('renders vertical separator with updated ARIA and classes', async () => {
    const fixture = TestBed.createComponent(DfSeparator);
    fixture.componentRef.setInput('orientation', 'vertical');
    await fixture.whenStable();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.classList.contains('df-separator')).toBe(true);
    expect(element.classList.contains('df-separator-vertical')).toBe(true);
    expect(element.classList.contains('df-separator-horizontal')).toBe(false);
    expect(element.getAttribute('aria-orientation')).toBe('vertical');
  });

  it('swaps classes and aria-orientation when orientation changes at runtime', async () => {
    const fixture = TestBed.createComponent(DfSeparator);
    await fixture.whenStable();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.classList.contains('df-separator-horizontal')).toBe(true);

    fixture.componentRef.setInput('orientation', 'vertical');
    await fixture.whenStable();
    expect(element.classList.contains('df-separator-vertical')).toBe(true);
    expect(element.classList.contains('df-separator-horizontal')).toBe(false);
    expect(element.getAttribute('aria-orientation')).toBe('vertical');

    fixture.componentRef.setInput('orientation', 'horizontal');
    await fixture.whenStable();
    expect(element.classList.contains('df-separator-horizontal')).toBe(true);
    expect(element.classList.contains('df-separator-vertical')).toBe(false);
    expect(element.getAttribute('aria-orientation')).toBe('horizontal');
  });
});
