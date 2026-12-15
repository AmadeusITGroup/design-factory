import { beforeAll, describe, expect, it, vi } from 'vitest';
import { getTestBed, TestBed } from '@angular/core/testing';
import { BrowserTestingModule, platformBrowserTesting } from '@angular/platform-browser/testing';
import { signal } from '@angular/core';
import { By } from '@angular/platform-browser';
import { A2uiRendererService, A2UI_RENDERER_CONFIG, SurfaceComponent, type BoundProperty } from '@a2ui/angular';
import { provideDfA2UI } from '../../provide-df-a2ui';
import { DfAlertComponent } from './df-alert.component';
import { AlertApi } from './df-alert.api';

const TESTBED_INIT_SYMBOL = Symbol.for('@angular/cli/testbed-setup');
beforeAll(() => {
  if (!(globalThis as Record<symbol, unknown>)[TESTBED_INIT_SYMBOL]) {
    getTestBed().initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  }
});

const CATALOG_ID = 'https://design-factory.amadeus.net/a2ui/catalogs/df/1.0/catalog.json';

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

    // The renderer leaves the type unset, so DF's own default (warning) applies.
    expect(fixture.componentInstance.type()).toBeUndefined();
    expect(fixture.debugElement.query(By.css('.df-alert-close-button'))).toBeNull();
    // warning/danger map to the assertive live-region role="alert"; the warning class is on the same node.
    const alert = fixture.debugElement.query(By.css('df-alert .df-alert-warning'));
    expect(alert).toBeTruthy();
    expect(alert.nativeElement.getAttribute('role')).toBe('alert');
  });

  function render(props: Record<string, BoundProperty<boolean> | BoundProperty<string>>) {
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [A2uiRendererService, { provide: A2UI_RENDERER_CONFIG, useValue: { catalogs: [] } }]
    });
    const fixture = TestBed.createComponent(DfAlertComponent);
    fixture.componentRef.setInput('surfaceId', 'surf1');
    fixture.componentRef.setInput('componentId', 'alert1');
    fixture.componentRef.setInput('props', { title: boundProperty('Review required'), ...props });
    return fixture;
  }

  it('shows the close button only when dismissible is set', async () => {
    const fixture = render({ dismissible: boundProperty(true), type: boundProperty('info') });
    await fixture.whenStable();
    expect(fixture.debugElement.query(By.css('.df-alert-close-button'))).toBeTruthy();
  });

  it('never makes a danger alert dismissible', async () => {
    const fixture = render({ dismissible: boundProperty(true), type: boundProperty('danger') });
    await fixture.whenStable();
    expect(fixture.debugElement.query(By.css('.df-alert-close-button'))).toBeNull();
  });

  it('fires the action when the alert is dismissed', async () => {
    const actionHandler = vi.fn();
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({ providers: [provideDfA2UI({ actionHandler })] });
    TestBed.inject(A2uiRendererService).processMessages([
      { version: '1.0', createSurface: { surfaceId: 'al', catalogId: CATALOG_ID } },
      {
        version: '1.0',
        updateComponents: {
          surfaceId: 'al',
          components: [
            {
              component: 'Alert',
              id: 'root',
              title: 'Saved',
              type: 'info',
              dismissible: true,
              action: { event: { name: 'alertClosed' } }
            }
          ]
        }
      }
    ] as never);
    const fixture = TestBed.createComponent(SurfaceComponent);
    fixture.componentRef.setInput('surfaceId', 'al');
    await fixture.whenStable();

    (fixture.nativeElement.querySelector('.df-alert-close-button') as HTMLElement).click();
    await vi.waitFor(() => expect(actionHandler).toHaveBeenCalledTimes(1));
    expect(actionHandler.mock.calls[0][0]).toMatchObject({ name: 'alertClosed' });
  });

  it('accepts dismissible and an action in the schema', () => {
    expect(
      AlertApi.schema.safeParse({
        title: 'Closable alert',
        dismissible: true,
        action: { event: { name: 'alertClosed' } }
      }).success
    ).toBe(true);
  });
});
