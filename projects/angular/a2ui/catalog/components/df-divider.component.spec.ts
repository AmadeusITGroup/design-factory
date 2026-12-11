import { beforeAll, describe, expect, it } from 'vitest';
import { signal } from '@angular/core';
import { By } from '@angular/platform-browser';
import { getTestBed, TestBed } from '@angular/core/testing';
import { BrowserTestingModule, platformBrowserTesting } from '@angular/platform-browser/testing';
import { A2UI_RENDERER_CONFIG, A2uiRendererService, type BoundProperty } from '@a2ui/angular';
import { DfDividerComponent } from './df-divider.component';

const TESTBED_INIT_SYMBOL = Symbol.for('@angular/cli/testbed-setup');
beforeAll(() => {
  if (!(globalThis as Record<symbol, unknown>)[TESTBED_INIT_SYMBOL]) {
    getTestBed().initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  }
});

function boundProperty<T>(value: T, onUpdate: (v: T) => void = () => {}): BoundProperty<T> {
  return { value: signal(value), raw: value, onUpdate };
}

describe('DfDividerComponent', () => {
  it('renders a df-separator', async () => {
    TestBed.configureTestingModule({
      providers: [A2uiRendererService, { provide: A2UI_RENDERER_CONFIG, useValue: { catalogs: [] } }]
    });
    const fixture = TestBed.createComponent(DfDividerComponent);
    fixture.componentRef.setInput('surfaceId', 'surf1');
    fixture.componentRef.setInput('componentId', 'divider1');
    fixture.componentRef.setInput('props', {});
    await fixture.whenStable();

    const separator = fixture.debugElement.query(By.css('df-separator'));
    expect(separator).toBeTruthy();
    expect(fixture.componentInstance.orientation()).toBe('horizontal');
    // df-separator renders an accessible separator host; default orientation is horizontal.
    expect(separator.nativeElement.getAttribute('role')).toBe('separator');
    expect(separator.nativeElement.getAttribute('aria-orientation')).toBe('horizontal');
    expect(separator.nativeElement.classList.contains('df-separator-horizontal')).toBe(true);
    // Spacing is applied on the cross axis only (block margin for a horizontal separator)
    // so its full width is preserved; honours --a2ui-divider-spacing.
    expect(separator.nativeElement.style.marginBlock).toContain('--a2ui-divider-spacing');
    expect(separator.nativeElement.style.marginInline).toBe('');
  });

  it('maps vertical axis to separator orientation', async () => {
    TestBed.configureTestingModule({
      providers: [A2uiRendererService, { provide: A2UI_RENDERER_CONFIG, useValue: { catalogs: [] } }]
    });
    const fixture = TestBed.createComponent(DfDividerComponent);
    fixture.componentRef.setInput('surfaceId', 'surf1');
    fixture.componentRef.setInput('componentId', 'divider1');
    fixture.componentRef.setInput('props', { axis: boundProperty('vertical') });
    await fixture.whenStable();

    expect(fixture.componentInstance.orientation()).toBe('vertical');
    const separator = fixture.debugElement.query(By.css('df-separator'));
    expect(separator.nativeElement.getAttribute('aria-orientation')).toBe('vertical');
    expect(separator.nativeElement.classList.contains('df-separator-vertical')).toBe(true);
    // Vertical separator gets inline (left/right) margin only, preserving its full height.
    expect(separator.nativeElement.style.marginInline).toContain('--a2ui-divider-spacing');
    expect(separator.nativeElement.style.marginBlock).toBe('');
  });
});
