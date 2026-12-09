import { beforeAll, describe, expect, it, vi } from 'vitest';
import { getTestBed, TestBed } from '@angular/core/testing';
import { BrowserTestingModule, platformBrowserTesting } from '@angular/platform-browser/testing';
import { getDebugNode, signal } from '@angular/core';
import { By } from '@angular/platform-browser';
import { A2uiRendererService, A2UI_RENDERER_CONFIG, SurfaceComponent, type BoundProperty } from '@a2ui/angular';
import { provideDfA2UI } from '../../provide-df-a2ui';
import { DfToggleComponent } from './df-toggle.component';

const TESTBED_INIT_SYMBOL = Symbol.for('@angular/cli/testbed-setup');
beforeAll(() => {
  if (!(globalThis as Record<symbol, unknown>)[TESTBED_INIT_SYMBOL]) {
    getTestBed().initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  }
});

function boundProperty<T>(value: T, onUpdate: (v: T) => void = () => {}): BoundProperty<T> {
  return { value: signal(value), raw: value, onUpdate };
}

describe('DfToggleComponent', () => {
  it('renders a df-toggle reflecting the bound value and projected label', async () => {
    TestBed.configureTestingModule({
      providers: [A2uiRendererService, { provide: A2UI_RENDERER_CONFIG, useValue: { catalogs: [] } }]
    });
    const fixture = TestBed.createComponent(DfToggleComponent);
    fixture.componentRef.setInput('surfaceId', 'surf1');
    fixture.componentRef.setInput('componentId', 'toggle1');
    fixture.componentRef.setInput('props', {
      value: boundProperty(true),
      label: boundProperty('Notifications')
    });
    await fixture.whenStable();

    const toggle = fixture.debugElement.query(By.css('df-toggle'));
    expect(toggle).toBeTruthy();
    const input = fixture.debugElement.query(By.css('input[type="checkbox"][role="switch"]'));
    expect(input.nativeElement.checked).toBe(true);
    expect(fixture.nativeElement.textContent).toContain('Notifications');
  });

  it('falls back to a generic accessible name and warns when neither label nor @accessibility.label is set', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    TestBed.configureTestingModule({
      providers: [A2uiRendererService, { provide: A2UI_RENDERER_CONFIG, useValue: { catalogs: [] } }]
    });
    const fixture = TestBed.createComponent(DfToggleComponent);
    fixture.componentRef.setInput('surfaceId', 'surf1');
    fixture.componentRef.setInput('componentId', 'toggle1');
    fixture.componentRef.setInput('props', { value: boundProperty(false) });
    await fixture.whenStable();

    const input = fixture.debugElement.query(By.css('input[role="switch"]')).nativeElement as HTMLInputElement;
    expect(input.getAttribute('aria-label')).toBe('Toggle');
    expect(warn).toHaveBeenCalled();
    warn.mockRestore();
  });

  it('disables the switch input when disabled is true', async () => {
    TestBed.configureTestingModule({
      providers: [A2uiRendererService, { provide: A2UI_RENDERER_CONFIG, useValue: { catalogs: [] } }]
    });
    const fixture = TestBed.createComponent(DfToggleComponent);
    fixture.componentRef.setInput('surfaceId', 'surf1');
    fixture.componentRef.setInput('componentId', 'toggle1');
    fixture.componentRef.setInput('props', { value: boundProperty(false), disabled: boundProperty(true) });
    await fixture.whenStable();

    const input = fixture.debugElement.query(By.css('input[role="switch"]')).nativeElement as HTMLInputElement;
    expect(input.disabled).toBe(true);
  });

  it('writes the new state back through onUpdate when toggled', async () => {
    const onUpdate = vi.fn();
    TestBed.configureTestingModule({
      providers: [A2uiRendererService, { provide: A2UI_RENDERER_CONFIG, useValue: { catalogs: [] } }]
    });
    const fixture = TestBed.createComponent(DfToggleComponent);
    fixture.componentRef.setInput('surfaceId', 'surf1');
    fixture.componentRef.setInput('componentId', 'toggle1');
    fixture.componentRef.setInput('props', { value: boundProperty(false, onUpdate) });
    await fixture.whenStable();

    fixture.componentInstance.handleCheckedChange(true);

    expect(onUpdate).toHaveBeenCalledWith(true);
  });

  it('dispatches the resolved action with checked context when toggled', async () => {
    const dispatchAction = vi.fn().mockResolvedValue(undefined);
    const surface = {
      dispatchAction,
      dataModel: {},
      catalog: { invoker: () => undefined }
    } as unknown;
    const surfaceGroup = { getSurface: () => surface } as unknown;

    TestBed.configureTestingModule({
      providers: [A2uiRendererService, { provide: A2UI_RENDERER_CONFIG, useValue: { catalogs: [] } }]
    });
    const fixture = TestBed.createComponent(DfToggleComponent);
    fixture.componentRef.setInput('surfaceId', 'surf1');
    fixture.componentRef.setInput('componentId', 'toggle1');
    fixture.componentRef.setInput('props', {
      value: boundProperty(false),
      action: boundProperty({ event: { name: 'toggled' } })
    });
    const rendererService = TestBed.inject(A2uiRendererService);
    vi.spyOn(rendererService, 'surfaceGroup', 'get').mockReturnValue(surfaceGroup as never);
    await fixture.whenStable();

    fixture.componentInstance.handleCheckedChange(true);

    expect(dispatchAction).toHaveBeenCalledWith({ event: { name: 'toggled', context: { checked: true } } }, 'toggle1');
  });

  describe('Actions on a real surface', () => {
    const CATALOG_ID = 'https://design-factory.amadeus.net/a2ui/catalogs/df/1.0/catalog.json';

    // The binder resolves `action` to an async closure, so these go through processMessages
    // rather than a hand-made boundProperty.
    async function change(action: unknown) {
      const actionHandler = vi.fn();
      TestBed.configureTestingModule({ providers: [provideDfA2UI({ actionHandler })] });
      TestBed.inject(A2uiRendererService).processMessages([
        { version: '1.0', createSurface: { surfaceId: 's', catalogId: CATALOG_ID } },
        {
          version: '1.0',
          updateComponents: { surfaceId: 's', components: [{ component: 'Toggle', id: 'root', value: false, action }] }
        }
      ] as never);
      const fixture = TestBed.createComponent(SurfaceComponent);
      fixture.componentRef.setInput('surfaceId', 's');
      await fixture.whenStable();
      // 1.0 mounts each catalog component in its own a2ui-ng-* host, outside the fixture's debug tree.
      getDebugNode((fixture.nativeElement as HTMLElement).querySelector('df-toggle'))!
        .injector.get(DfToggleComponent)
        .handleCheckedChange(true);
      await fixture.whenStable();
      return actionHandler;
    }

    it('keeps the agent event name and adds the checked context to an event action', async () => {
      const actionHandler = await change({ event: { name: 'chg' } });

      expect(actionHandler).toHaveBeenCalledTimes(1);
      expect(actionHandler.mock.calls[0][0]).toMatchObject({ name: 'chg', context: { checked: true } });
    });

    it('runs a functionCall action instead of dispatching an event', async () => {
      const open = vi.spyOn(window, 'open').mockReturnValue(null);
      const actionHandler = await change({
        functionCall: { '@call': 'openUrl', args: { url: 'https://example.com/' } }
      });

      expect(open).toHaveBeenCalledWith('https://example.com/', '_blank', 'noopener,noreferrer');
      expect(actionHandler).not.toHaveBeenCalled();
      open.mockRestore();
    });
  });
});
