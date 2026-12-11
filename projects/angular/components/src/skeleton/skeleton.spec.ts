import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { DfSkeleton } from './skeleton';

describe('DfSkeleton', () => {
  let fixture: ComponentFixture<DfSkeleton>;
  let element: HTMLElement;

  beforeEach(() => {
    fixture = TestBed.createComponent(DfSkeleton);
    element = fixture.nativeElement;
  });

  it('renders a single decorative text line by default', async () => {
    await fixture.whenStable();
    expect(element.classList.contains('df-skeleton-text')).toBe(true);
    expect(element.getAttribute('aria-hidden')).toBe('true');
    expect(element.querySelectorAll('.df-skeleton-line')).toHaveLength(1);
    expect(element.classList.contains('df-skeleton-animated')).toBe(true);
  });

  it('renders the requested number of text lines', async () => {
    fixture.componentRef.setInput('rows', 3);
    await fixture.whenStable();
    expect(element.querySelectorAll('.df-skeleton-line')).toHaveLength(3);
  });

  it('falls back to one text line when rows is not a number', async () => {
    fixture.componentRef.setInput('rows', 'abc');
    await fixture.whenStable();
    expect(element.querySelectorAll('.df-skeleton-line')).toHaveLength(1);
  });

  it('ignores rows for non-text variants', async () => {
    fixture.componentRef.setInput('variant', 'rectangle');
    fixture.componentRef.setInput('rows', 3);
    await fixture.whenStable();
    expect(element.classList.contains('df-skeleton-rectangle')).toBe(true);
    expect(element.classList.contains('df-skeleton-text')).toBe(false);
    expect(element.querySelectorAll('.df-skeleton-line')).toHaveLength(0);
  });

  it('applies width, height and animation', async () => {
    fixture.componentRef.setInput('variant', 'circle');
    fixture.componentRef.setInput('width', '4rem');
    fixture.componentRef.setInput('height', '4rem');
    fixture.componentRef.setInput('animated', false);
    await fixture.whenStable();
    expect(element.classList.contains('df-skeleton-circle')).toBe(true);
    expect(element.classList.contains('df-skeleton-animated')).toBe(false);
    expect(element.style.width).toBe('4rem');
    expect(element.style.height).toBe('4rem');
  });

  it('applies a predefined size to form-field and button', async () => {
    fixture.componentRef.setInput('variant', 'button');
    fixture.componentRef.setInput('height', 'lg');
    await fixture.whenStable();
    expect(element.classList.contains('df-skeleton-lg')).toBe(true);
    expect(element.style.height).toBe('');
  });

  it('applies the height to each text line instead of the host', async () => {
    fixture.componentRef.setInput('rows', 2);
    fixture.componentRef.setInput('height', '0.5em');
    await fixture.whenStable();
    expect(element.style.height).toBe('');
    const lines = element.querySelectorAll<HTMLElement>('.df-skeleton-line');
    expect(lines).toHaveLength(2);
    lines.forEach((line) => expect(line.style.height).toBe('0.5em'));
  });
});
