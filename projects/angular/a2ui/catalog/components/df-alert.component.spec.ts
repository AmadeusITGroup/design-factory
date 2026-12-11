import { beforeAll, describe, expect, it } from 'vitest';
import { getTestBed, TestBed } from '@angular/core/testing';
import { BrowserTestingModule, platformBrowserTesting } from '@angular/platform-browser/testing';
import { signal } from '@angular/core';
import { By } from '@angular/platform-browser';
import { A2uiRendererService, A2UI_RENDERER_CONFIG, type BoundProperty } from '@a2ui/angular';
import { DfAlertComponent } from './df-alert.component';
import { AlertApi } from './df-alert.api';

const TESTBED_INIT_SYMBOL = Symbol.for('@angular/cli/testbed-setup');
beforeAll(() => {
  if (!(globalThis as Record<symbol, unknown>)[TESTBED_INIT_SYMBOL]) {
    getTestBed().initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  }
});

function boundProperty<T>(value: T, onUpdate: (v: T) => void = () => {}): BoundProperty<T> {
  return { value: signal(value), raw: value, onUpdate };
}

describe('DfAlertComponent', () => {
  it('renders a df-alert with title and details', async () => {
    TestBed.configureTestingModule({
      providers: [A2uiRendererService, { provide: A2UI_RENDERER_CONFIG, useValue: { catalogs: [] } }]
    });
    const fixture = TestBed.createComponent(DfAlertComponent);
    fixture.componentRef.setInput('surfaceId', 'surf1');
    fixture.componentRef.setInput('componentId', 'alert1');
    fixture.componentRef.setInput('props', {
      title: boundProperty('Connection restored'),
      details: boundProperty('Your session is active again.'),
      type: boundProperty('success')
    });
    await fixture.whenStable();

    const alert = fixture.debugElement.query(By.css('df-alert .df-alert-success'));
    expect(alert).toBeTruthy();
    // success/info/tip map to the polite live-region role="status".
    expect(alert.nativeElement.getAttribute('role')).toBe('status');
    expect(fixture.nativeElement.textContent).toContain('Connection restored');
    expect(fixture.nativeElement.textContent).toContain('Your session is active again.');
  });

  it('renders a non dismissible warning alert by default', async () => {
    TestBed.configureTestingModule({
      providers: [A2uiRendererService, { provide: A2UI_RENDERER_CONFIG, useValue: { catalogs: [] } }]
    });
    const fixture = TestBed.createComponent(DfAlertComponent);
    fixture.componentRef.setInput('surfaceId', 'surf1');
    fixture.componentRef.setInput('componentId', 'alert1');
    fixture.componentRef.setInput('props', { title: boundProperty('Review required') });
    await fixture.whenStable();

    expect(fixture.componentInstance.type()).toBe('warning');
    expect(fixture.debugElement.query(By.css('.df-alert-close-button'))).toBeNull();
    // warning/danger map to the assertive live-region role="alert"; the warning class is on the same node.
    const alert = fixture.debugElement.query(By.css('df-alert .df-alert-warning'));
    expect(alert).toBeTruthy();
    expect(alert.nativeElement.getAttribute('role')).toBe('alert');
  });

  it('does not advertise dismissible or a close action in the schema', () => {
    const result = AlertApi.schema.safeParse({ title: 'Closable alert', dismissible: true });
    expect(result.success).toBe(false);
    expect(AlertApi.schema.safeParse({ title: 'Alert', action: { event: { name: 'alertClosed' } } }).success).toBe(
      false
    );
  });
});
