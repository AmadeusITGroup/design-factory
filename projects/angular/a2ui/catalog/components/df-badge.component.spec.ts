import { beforeAll, describe, expect, it } from 'vitest';
import { getTestBed, TestBed } from '@angular/core/testing';
import { BrowserTestingModule, platformBrowserTesting } from '@angular/platform-browser/testing';
import { signal } from '@angular/core';
import { By } from '@angular/platform-browser';
import { A2uiRendererService, A2UI_RENDERER_CONFIG, type BoundProperty } from '@a2ui/angular';
import { DfTooltip } from '@design-factory/angular/tooltip';
import { DfBadgeComponent } from './df-badge.component';

const TESTBED_INIT_SYMBOL = Symbol.for('@angular/cli/testbed-setup');
beforeAll(() => {
  if (!(globalThis as Record<symbol, unknown>)[TESTBED_INIT_SYMBOL]) {
    getTestBed().initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  }
});

function boundProperty<T>(value: T, onUpdate: (v: T) => void = () => {}): BoundProperty<T> {
  return { value: signal(value), raw: value, onUpdate };
}

function createBadge(props: Record<string, unknown>) {
  TestBed.configureTestingModule({
    providers: [A2uiRendererService, { provide: A2UI_RENDERER_CONFIG, useValue: { catalogs: [] } }]
  });
  const fixture = TestBed.createComponent(DfBadgeComponent);
  fixture.componentRef.setInput('surfaceId', 'surf1');
  fixture.componentRef.setInput('componentId', 'badge1');
  fixture.componentRef.setInput('props', props);
  return fixture;
}

async function renderBadge(props: Record<string, unknown>) {
  const fixture = createBadge(props);
  await fixture.whenStable();
  return fixture;
}

describe('DfBadgeComponent', () => {
  it('renders a df-badge with the text and the mapped type/size/appearance classes', async () => {
    const fixture = await renderBadge({
      text: boundProperty('New'),
      type: boundProperty('success'),
      size: boundProperty('lg'),
      appearance: boundProperty('solid')
    });

    const badge = fixture.debugElement.query(By.css('df-badge'));
    expect(badge).toBeTruthy();
    expect(fixture.nativeElement.textContent).toContain('New');
    expect(badge.nativeElement.classList).toContain('df-badge-success');
    expect(badge.nativeElement.classList).toContain('df-badge-lg');
    expect(badge.nativeElement.classList).toContain('df-badge-solid');
  });

  it('defaults to an info / md / solid badge', () => {
    const fixture = createBadge({ text: boundProperty('Label') });

    expect(fixture.componentInstance.type()).toBe('info');
    expect(fixture.componentInstance.size()).toBe('md');
    expect(fixture.componentInstance.appearance()).toBe('solid');
  });

  it('renders the dot appearance and sm size, and puts weight on a wrapper div as its flex', async () => {
    const fixture = await renderBadge({
      text: boundProperty('Online'),
      appearance: boundProperty('dot'),
      size: boundProperty('sm'),
      weight: boundProperty(3)
    });

    const badge = fixture.debugElement.query(By.css('df-badge')).nativeElement as HTMLElement;
    expect(badge.classList).toContain('df-badge-dot');
    expect(badge.classList).toContain('df-badge-sm');
    expect(badge.classList).not.toContain('df-badge-solid');
    expect(badge.style.flex).toBe('');
    expect((badge.parentElement as HTMLElement).style.flex.split(' ')[0]).toBe('3');
    expect(badge.hasAttribute('tabindex')).toBe(false);
    expect(fixture.debugElement.query(By.directive(DfTooltip)).injector.get(DfTooltip).disabled()).toBe(true);
  });

  it('truncates a text over 30 characters, keeps the full text in a tooltip and makes the badge focusable', async () => {
    const text = 'abcdefghij abcdefghij abcdefghij XYZ';
    const fixture = await renderBadge({ text: boundProperty(text) });

    const badge = fixture.debugElement.query(By.css('df-badge')).nativeElement as HTMLElement;
    expect(badge.textContent?.trim()).toBe('abcdefghij abcdefghij abcdefgh…');
    expect(badge.getAttribute('tabindex')).toBe('0');
    const tooltip = fixture.debugElement.query(By.directive(DfTooltip)).injector.get(DfTooltip);
    expect(tooltip.content()).toBe(text);
    expect(tooltip.disabled()).toBe(false);
  });

  it('shows a text of exactly 30 characters in full', async () => {
    const text = 'abcdefghij abcdefghij abcdefgh';
    expect(text.length).toBe(30);
    const fixture = await renderBadge({ text: boundProperty(text) });

    const badge = fixture.debugElement.query(By.css('df-badge')).nativeElement as HTMLElement;
    expect(badge.textContent?.trim()).toBe(text);
    expect(badge.hasAttribute('tabindex')).toBe(false);
  });

  it('renders an optional decorative leading icon', async () => {
    const fixture = await renderBadge({
      text: boundProperty('Error'),
      iconClass: boundProperty('fa-light fa-minus-octagon')
    });

    const icon = fixture.debugElement.query(By.css('df-badge df-icon')).nativeElement as HTMLElement;
    expect(icon.classList).toContain('fa-minus-octagon');
    expect(icon.getAttribute('aria-hidden')).toBe('true');

    TestBed.resetTestingModule();
    const plain = await renderBadge({ text: boundProperty('Error') });
    expect(plain.debugElement.query(By.css('df-icon'))).toBeNull();
  });

  it('announces a text bound to the data model with role="status" and a literal text without a role', async () => {
    const bound = await renderBadge({
      text: { ...boundProperty('Pending'), raw: { '@path': '/status' } }
    });
    expect(bound.debugElement.query(By.css('df-badge')).nativeElement.getAttribute('role')).toBe('status');

    TestBed.resetTestingModule();
    const literal = await renderBadge({ text: boundProperty('Pending') });
    expect(literal.debugElement.query(By.css('df-badge')).nativeElement.hasAttribute('role')).toBe(false);
  });

  it('clamps an unknown type to the info fallback', () => {
    const fixture = createBadge({
      text: boundProperty('Label'),
      type: boundProperty('not-a-real-type')
    });

    expect(fixture.componentInstance.type()).toBe('info');
  });
});
