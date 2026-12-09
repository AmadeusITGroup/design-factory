import { beforeAll, describe, expect, it } from 'vitest';
import { getTestBed, TestBed } from '@angular/core/testing';
import { BrowserTestingModule, platformBrowserTesting } from '@angular/platform-browser/testing';
import { signal } from '@angular/core';
import { By } from '@angular/platform-browser';
import { A2uiRendererService, A2UI_RENDERER_CONFIG, type BoundProperty } from '@a2ui/angular';
import { DfTagComponent } from './df-tag.component';

const TESTBED_INIT_SYMBOL = Symbol.for('@angular/cli/testbed-setup');
beforeAll(() => {
  if (!(globalThis as Record<symbol, unknown>)[TESTBED_INIT_SYMBOL]) {
    getTestBed().initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  }
});

function boundProperty<T>(value: T, onUpdate: (v: T) => void = () => {}): BoundProperty<T> {
  return { value: signal(value), raw: value, onUpdate };
}

describe('DfTagComponent', () => {
  it('renders a df-tag with the text and the text as its accessible name', async () => {
    TestBed.configureTestingModule({
      providers: [A2uiRendererService, { provide: A2UI_RENDERER_CONFIG, useValue: { catalogs: [] } }]
    });
    const fixture = TestBed.createComponent(DfTagComponent);
    fixture.componentRef.setInput('surfaceId', 'surf1');
    fixture.componentRef.setInput('componentId', 'tag1');
    fixture.componentRef.setInput('props', {
      text: boundProperty('Business'),
      type: boundProperty('success'),
      appearance: boundProperty('outline'),
      size: boundProperty('lg')
    });
    await fixture.whenStable();

    const tag = fixture.debugElement.query(By.css('df-tag'));
    expect(tag).toBeTruthy();
    expect(fixture.nativeElement.textContent).toContain('Business');
    expect(tag.nativeElement.getAttribute('aria-label')).toBe('Business');
    expect(fixture.componentInstance.type()).toBe('success');
    expect(fixture.componentInstance.appearance()).toBe('outline');
    expect(fixture.componentInstance.size()).toBe('lg');
  });

  it('disables the df-tag and puts weight on it as its flex', async () => {
    TestBed.configureTestingModule({
      providers: [A2uiRendererService, { provide: A2UI_RENDERER_CONFIG, useValue: { catalogs: [] } }]
    });
    const fixture = TestBed.createComponent(DfTagComponent);
    fixture.componentRef.setInput('surfaceId', 'surf1');
    fixture.componentRef.setInput('componentId', 'tag1');
    fixture.componentRef.setInput('props', {
      text: boundProperty('Business'),
      disabled: boundProperty(true),
      weight: boundProperty(3)
    });
    await fixture.whenStable();

    const tag = fixture.debugElement.query(By.css('df-tag')).nativeElement as HTMLElement;
    expect(tag.getAttribute('aria-disabled')).toBe('true');
    expect(tag.style.flex).toContain('3');
  });

  it('defaults to an info / soft / md tag and clamps unknown enums', () => {
    TestBed.configureTestingModule({
      providers: [A2uiRendererService, { provide: A2UI_RENDERER_CONFIG, useValue: { catalogs: [] } }]
    });
    const fixture = TestBed.createComponent(DfTagComponent);
    fixture.componentRef.setInput('surfaceId', 'surf1');
    fixture.componentRef.setInput('componentId', 'tag1');
    fixture.componentRef.setInput('props', {
      text: boundProperty('Label'),
      type: boundProperty('bogus'),
      // 'sm' is not a valid tag size (tags only support md/lg); it must clamp to md.
      size: boundProperty('sm')
    });

    expect(fixture.componentInstance.type()).toBe('info');
    expect(fixture.componentInstance.appearance()).toBe('soft');
    expect(fixture.componentInstance.size()).toBe('md');
    expect(fixture.componentInstance.disabled()).toBe(false);
  });
});
