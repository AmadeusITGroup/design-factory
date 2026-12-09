import { beforeAll, describe, expect, it } from 'vitest';
import { getTestBed, TestBed } from '@angular/core/testing';
import { BrowserTestingModule, platformBrowserTesting } from '@angular/platform-browser/testing';
import { signal } from '@angular/core';
import { By } from '@angular/platform-browser';
import { A2uiRendererService, A2UI_RENDERER_CONFIG, type BoundProperty } from '@a2ui/angular';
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

describe('DfBadgeComponent', () => {
  it('renders a df-badge with the text and the mapped type/size/appearance classes', async () => {
    TestBed.configureTestingModule({
      providers: [A2uiRendererService, { provide: A2UI_RENDERER_CONFIG, useValue: { catalogs: [] } }]
    });
    const fixture = TestBed.createComponent(DfBadgeComponent);
    fixture.componentRef.setInput('surfaceId', 'surf1');
    fixture.componentRef.setInput('componentId', 'badge1');
    fixture.componentRef.setInput('props', {
      text: boundProperty('New'),
      type: boundProperty('success'),
      size: boundProperty('lg'),
      appearance: boundProperty('solid')
    });
    await fixture.whenStable();

    const badge = fixture.debugElement.query(By.css('df-badge'));
    expect(badge).toBeTruthy();
    expect(fixture.nativeElement.textContent).toContain('New');
    expect(badge.nativeElement.classList).toContain('df-badge-success');
    expect(badge.nativeElement.classList).toContain('df-badge-lg');
    expect(badge.nativeElement.classList).toContain('df-badge-solid');
  });

  it('defaults to an info / md / solid badge', () => {
    TestBed.configureTestingModule({
      providers: [A2uiRendererService, { provide: A2UI_RENDERER_CONFIG, useValue: { catalogs: [] } }]
    });
    const fixture = TestBed.createComponent(DfBadgeComponent);
    fixture.componentRef.setInput('surfaceId', 'surf1');
    fixture.componentRef.setInput('componentId', 'badge1');
    fixture.componentRef.setInput('props', { text: boundProperty('Label') });

    expect(fixture.componentInstance.type()).toBe('info');
    expect(fixture.componentInstance.size()).toBe('md');
    expect(fixture.componentInstance.appearance()).toBe('solid');
  });

  it('renders the dot appearance and sm size, and puts weight on the df-badge as its flex', async () => {
    TestBed.configureTestingModule({
      providers: [A2uiRendererService, { provide: A2UI_RENDERER_CONFIG, useValue: { catalogs: [] } }]
    });
    const fixture = TestBed.createComponent(DfBadgeComponent);
    fixture.componentRef.setInput('surfaceId', 'surf1');
    fixture.componentRef.setInput('componentId', 'badge1');
    fixture.componentRef.setInput('props', {
      text: boundProperty('Online'),
      appearance: boundProperty('dot'),
      size: boundProperty('sm'),
      weight: boundProperty(3)
    });
    await fixture.whenStable();

    const badge = fixture.debugElement.query(By.css('df-badge')).nativeElement as HTMLElement;
    expect(badge.classList).toContain('df-badge-dot');
    expect(badge.classList).toContain('df-badge-sm');
    expect(badge.classList).not.toContain('df-badge-solid');
    expect(badge.style.flex).toContain('3');
  });

  it('clamps an unknown type to the info fallback', () => {
    TestBed.configureTestingModule({
      providers: [A2uiRendererService, { provide: A2UI_RENDERER_CONFIG, useValue: { catalogs: [] } }]
    });
    const fixture = TestBed.createComponent(DfBadgeComponent);
    fixture.componentRef.setInput('surfaceId', 'surf1');
    fixture.componentRef.setInput('componentId', 'badge1');
    fixture.componentRef.setInput('props', {
      text: boundProperty('Label'),
      type: boundProperty('not-a-real-type')
    });

    expect(fixture.componentInstance.type()).toBe('info');
  });
});
