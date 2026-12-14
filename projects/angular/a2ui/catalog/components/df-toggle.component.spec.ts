import { beforeAll, describe, expect, it, vi } from 'vitest';
import { type ComponentFixture, getTestBed, TestBed } from '@angular/core/testing';
import { BrowserTestingModule, platformBrowserTesting } from '@angular/platform-browser/testing';
import { getDebugNode, signal, type WritableSignal } from '@angular/core';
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

function createToggle(props: Record<string, unknown>) {
  TestBed.configureTestingModule({
    providers: [A2uiRendererService, { provide: A2UI_RENDERER_CONFIG, useValue: { catalogs: [] } }]
  });
  const fixture = TestBed.createComponent(DfToggleComponent);
  fixture.componentRef.setInput('surfaceId', 'surf1');
  fixture.componentRef.setInput('componentId', 'toggle1');
  fixture.componentRef.setInput('props', props);
  return fixture;
}

async function renderToggle(props: Record<string, unknown>) {
  const fixture = createToggle(props);
  await fixture.whenStable();
  return fixture;
}

describe('DfToggleComponent', () => {
  it('renders a df-toggle reflecting the bound value', async () => {
    const fixture = await renderToggle({ value: boundProperty(true), label: boundProperty('Notifications') });

    expect(fixture.debugElement.query(By.css('df-toggle'))).toBeTruthy();
    const input = fixture.debugElement.query(By.css('input[type="checkbox"][role="switch"]'));
    expect(input.nativeElement.checked).toBe(true);
  });

  describe('labels', () => {
    const stateText = (fixture: ComponentFixture<DfToggleComponent>) =>
      (fixture.nativeElement as HTMLElement).querySelector('.df-toggle-content')?.textContent?.trim();

    it('renders the description label above the switch and associates it with the switch input', async () => {
      const fixture = await renderToggle({ value: boundProperty(false), label: boundProperty('Notifications') });

      const wrapper = (fixture.nativeElement as HTMLElement).querySelector('.df-a2ui-toggle')!;
      const label = wrapper.querySelector('df-label label') as HTMLLabelElement;
      const toggle = wrapper.querySelector('df-toggle')!;
      expect(label.textContent?.trim()).toBe('Notifications');
      expect(label.compareDocumentPosition(toggle) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
      const input = toggle.querySelector('input[role="switch"]') as HTMLInputElement;
      expect(input.getAttribute('aria-labelledby')).toBe(label.id);
      expect(input.hasAttribute('aria-label')).toBe(false);
    });

    it('shows onLabel or offLabel after the switch and follows the value', async () => {
      const value = boundProperty(false);
      const fixture = await renderToggle({
        value,
        onLabel: boundProperty('Enabled'),
        offLabel: boundProperty('Disabled')
      });
      expect(stateText(fixture)).toBe('Disabled');

      (value.value as WritableSignal<boolean>).set(true);
      await fixture.whenStable();
      expect(stateText(fixture)).toBe('Enabled');
    });

    it('switches the state label when the user toggles the switch', async () => {
      const value = signal(false);
      const fixture = await renderToggle({ value: { value, raw: false, onUpdate: (v: boolean) => value.set(v) } });
      expect(stateText(fixture)).toBe('Off');

      (fixture.nativeElement.querySelector('input[role="switch"]') as HTMLInputElement).click();
      await fixture.whenStable();

      expect(stateText(fixture)).toBe('On');
    });

    it('defaults the state label to On and Off', async () => {
      expect(stateText(await renderToggle({ value: boundProperty(true) }))).toBe('On');
      TestBed.resetTestingModule();
      expect(stateText(await renderToggle({ value: boundProperty(false) }))).toBe('Off');
    });

    it('names the switch with @accessibility.label before the description label', async () => {
      const fixture = await renderToggle({
        value: boundProperty(false),
        label: boundProperty('Notifications'),
        '@accessibility': boundProperty({ label: 'Toggle email notifications' })
      });

      const input = fixture.nativeElement.querySelector('input[role="switch"]') as HTMLInputElement;
      expect(input.getAttribute('aria-label')).toBe('Toggle email notifications');
      expect(input.hasAttribute('aria-labelledby')).toBe(false);
    });

    it('falls back to a generic accessible name and warns when neither label nor @accessibility.label is set', async () => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
      const fixture = await renderToggle({ value: boundProperty(false) });

      const input = fixture.nativeElement.querySelector('input[role="switch"]') as HTMLInputElement;
      expect(input.getAttribute('aria-label')).toBe('Toggle');
      expect(warn).toHaveBeenCalled();
      warn.mockRestore();
    });
  });

  describe('clickable area', () => {
    it('does not toggle when the wrapper is clicked outside the switch and its state text', async () => {
      const onUpdate = vi.fn();
      const fixture = await renderToggle({ value: boundProperty(false, onUpdate), weight: boundProperty(1) });

      (fixture.nativeElement.querySelector('.df-a2ui-toggle') as HTMLElement).click();
      await fixture.whenStable();

      expect(onUpdate).not.toHaveBeenCalled();
      expect((fixture.nativeElement.querySelector('input[role="switch"]') as HTMLInputElement).checked).toBe(false);
    });

    it('toggles when the state text is clicked', async () => {
      const onUpdate = vi.fn();
      const fixture = await renderToggle({ value: boundProperty(false, onUpdate) });

      (fixture.nativeElement.querySelector('.df-toggle-content') as HTMLElement).click();
      await fixture.whenStable();

      expect(onUpdate).toHaveBeenCalledWith(true);
    });

    it('puts weight on the wrapper and not on df-toggle', async () => {
      const fixture = await renderToggle({ value: boundProperty(false), weight: boundProperty(2) });

      expect((fixture.nativeElement.querySelector('.df-a2ui-toggle') as HTMLElement).style.flex).toContain('2');
      expect((fixture.nativeElement.querySelector('df-toggle') as HTMLElement).style.flex).toBe('');
    });
  });

  it('disables the switch input when disabled is true', async () => {
    const fixture = await renderToggle({ value: boundProperty(false), disabled: boundProperty(true) });

    const input = fixture.debugElement.query(By.css('input[role="switch"]')).nativeElement as HTMLInputElement;
    expect(input.disabled).toBe(true);
  });

  it('writes the new state back through onUpdate when toggled', async () => {
    const onUpdate = vi.fn();
    const fixture = await renderToggle({ value: boundProperty(false, onUpdate) });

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

    const fixture = createToggle({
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
