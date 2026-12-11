import { TestBed } from '@angular/core/testing';
import { DomSanitizer } from '@angular/platform-browser';
import { describe, expect, it, vi } from 'vitest';
import { DfIcon } from './icon';

describe('DfIcon', () => {
  it('adds the df-icon class and aria-hidden', async () => {
    const fixture = TestBed.createComponent(DfIcon);
    await fixture.whenStable();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.classList.contains('df-icon')).toBe(true);
    expect(element.getAttribute('aria-hidden')).toBe('true');
  });

  it('renders a trusted svg with normalized attributes', async () => {
    const fixture = TestBed.createComponent(DfIcon);
    const sanitizer = TestBed.inject(DomSanitizer);
    fixture.componentRef.setInput(
      'icon',
      sanitizer.bypassSecurityTrustHtml('<span>ignored</span><svg viewBox="0 0 24 24"><path d="M4 11h16v2H4z" /></svg>')
    );
    await fixture.whenStable();

    const element = fixture.nativeElement as HTMLElement;
    const svg = element.querySelector('svg');
    expect(element.classList.contains('df-icon-svg')).toBe(true);
    expect(element.querySelector('span')).toBeNull();
    expect(svg?.getAttribute('viewBox')).toBe('0 0 24 24');
    expect(svg?.getAttribute('fit')).toBe('');
    expect(svg?.getAttribute('height')).toBe('100%');
    expect(svg?.getAttribute('width')).toBe('100%');
    expect(svg?.getAttribute('preserveAspectRatio')).toBe('xMidYMid meet');
    expect(svg?.getAttribute('focusable')).toBe('false');
    expect(svg?.getAttribute('aria-hidden')).toBe('true');
  });

  it('ignores trusted content without an svg element', async () => {
    const fixture = TestBed.createComponent(DfIcon);
    const sanitizer = TestBed.inject(DomSanitizer);
    fixture.componentRef.setInput('icon', sanitizer.bypassSecurityTrustHtml('<span>Not an icon</span>'));
    await fixture.whenStable();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.classList.contains('df-icon-svg')).toBe(false);
    expect(element.childElementCount).toBe(0);
  });

  it('reuses cached svg content after switching icons', async () => {
    const sanitizer = TestBed.inject(DomSanitizer);
    const firstIcon = sanitizer.bypassSecurityTrustHtml(
      '<svg data-cache-test="first" viewBox="0 0 24 24"><path d="M3 12h18" /></svg>'
    );
    const secondIcon = sanitizer.bypassSecurityTrustHtml(
      '<svg data-cache-test="second" viewBox="0 0 24 24"><path d="M12 3v18" /></svg>'
    );
    const bypassSecurityTrustHtml = vi.spyOn(sanitizer, 'bypassSecurityTrustHtml');
    const fixture = TestBed.createComponent(DfIcon);

    fixture.componentRef.setInput('icon', firstIcon);
    await fixture.whenStable();
    const firstIconHtml = fixture.nativeElement.innerHTML;

    fixture.componentRef.setInput('icon', secondIcon);
    await fixture.whenStable();
    expect(fixture.nativeElement.innerHTML).not.toBe(firstIconHtml);
    expect(bypassSecurityTrustHtml).toHaveBeenCalledTimes(2);

    fixture.componentRef.setInput('icon', firstIcon);
    await fixture.whenStable();
    expect(fixture.nativeElement.innerHTML).toBe(firstIconHtml);
    expect(bypassSecurityTrustHtml).toHaveBeenCalledTimes(2);
  });
});
