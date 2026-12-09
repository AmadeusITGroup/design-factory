import { beforeAll, describe, expect, it, vi } from 'vitest';
import { getTestBed, TestBed } from '@angular/core/testing';
import { BrowserTestingModule, platformBrowserTesting } from '@angular/platform-browser/testing';
import { getDebugNode, signal } from '@angular/core';
import { By } from '@angular/platform-browser';
import { A2uiRendererService, A2UI_RENDERER_CONFIG, SurfaceComponent, type BoundProperty } from '@a2ui/angular';
import { provideDfA2UI } from '../../provide-df-a2ui';
import { DfRating } from '@design-factory/angular/rating';
import { DfRatingComponent } from './df-rating.component';

const TESTBED_INIT_SYMBOL = Symbol.for('@angular/cli/testbed-setup');
beforeAll(() => {
  if (!(globalThis as Record<symbol, unknown>)[TESTBED_INIT_SYMBOL]) {
    getTestBed().initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  }
});

function boundProperty<T>(value: T, onUpdate: (v: T) => void = () => {}): BoundProperty<T> {
  return { value: signal(value), raw: value, onUpdate };
}

describe('DfRatingComponent', () => {
  it('renders a df-rating with the mapped value and max', async () => {
    TestBed.configureTestingModule({
      providers: [A2uiRendererService, { provide: A2UI_RENDERER_CONFIG, useValue: { catalogs: [] } }]
    });
    const fixture = TestBed.createComponent(DfRatingComponent);
    fixture.componentRef.setInput('surfaceId', 'surf1');
    fixture.componentRef.setInput('componentId', 'rating1');
    fixture.componentRef.setInput('props', {
      value: boundProperty(3),
      max: boundProperty(5),
      showValue: boundProperty(true)
    });
    await fixture.whenStable();

    const rating = fixture.debugElement.query(By.css('df-rating'));
    expect(rating).toBeTruthy();
    // Five stars rendered for max=5.
    expect(fixture.debugElement.queryAll(By.css('.df-rating-star')).length).toBe(5);
    expect(fixture.componentInstance.value()).toBe(3);
    expect(fixture.componentInstance.max()).toBe(5);
  });

  it('forwards readonly, resettable, showValue and disabled to df-rating', async () => {
    TestBed.configureTestingModule({
      providers: [A2uiRendererService, { provide: A2UI_RENDERER_CONFIG, useValue: { catalogs: [] } }]
    });
    const fixture = TestBed.createComponent(DfRatingComponent);
    fixture.componentRef.setInput('surfaceId', 'surf1');
    fixture.componentRef.setInput('componentId', 'rating1');
    fixture.componentRef.setInput('props', {
      value: boundProperty(2),
      readonly: boundProperty(true),
      resettable: boundProperty(true),
      showValue: boundProperty(true),
      disabled: boundProperty(true)
    });
    await fixture.whenStable();

    const rating = getDebugNode(fixture.debugElement.query(By.css('df-rating')).nativeElement)!.injector.get(DfRating);
    expect(rating.readonly()).toBe(true);
    expect(rating.resettable()).toBe(true);
    expect(rating.showValue()).toBe(true);
    expect(rating.disabled()).toBe(true);
  });

  it('clamps a value above max, and renders 0 as an empty rating', () => {
    TestBed.configureTestingModule({
      providers: [A2uiRendererService, { provide: A2UI_RENDERER_CONFIG, useValue: { catalogs: [] } }]
    });
    const fixture = TestBed.createComponent(DfRatingComponent);
    fixture.componentRef.setInput('surfaceId', 'surf1');
    fixture.componentRef.setInput('componentId', 'rating1');
    fixture.componentRef.setInput('props', { value: boundProperty(9), max: boundProperty(4) });
    expect(fixture.componentInstance.value()).toBe(4);

    fixture.componentRef.setInput('props', { value: boundProperty(0) });
    expect(fixture.componentInstance.value()).toBeNull();
  });

  it('defaults value to null (empty rating) and max to 5, clamping an invalid max', () => {
    TestBed.configureTestingModule({
      providers: [A2uiRendererService, { provide: A2UI_RENDERER_CONFIG, useValue: { catalogs: [] } }]
    });
    const fixture = TestBed.createComponent(DfRatingComponent);
    fixture.componentRef.setInput('surfaceId', 'surf1');
    fixture.componentRef.setInput('componentId', 'rating1');
    fixture.componentRef.setInput('props', { value: boundProperty(undefined), max: boundProperty(-2) });

    expect(fixture.componentInstance.value()).toBeNull();
    expect(fixture.componentInstance.max()).toBe(5);
  });

  it('writes the new value back through onUpdate when changed', async () => {
    const onUpdate = vi.fn();
    TestBed.configureTestingModule({
      providers: [A2uiRendererService, { provide: A2UI_RENDERER_CONFIG, useValue: { catalogs: [] } }]
    });
    const fixture = TestBed.createComponent(DfRatingComponent);
    fixture.componentRef.setInput('surfaceId', 'surf1');
    fixture.componentRef.setInput('componentId', 'rating1');
    fixture.componentRef.setInput('props', { value: boundProperty(2, onUpdate) });
    await fixture.whenStable();

    fixture.componentInstance.handleValueChange(4);
    expect(onUpdate).toHaveBeenCalledWith(4);

    // A null (cleared) value writes back 0.
    fixture.componentInstance.handleValueChange(null);
    expect(onUpdate).toHaveBeenCalledWith(0);
  });

  it('dispatches the resolved action with value context when changed', async () => {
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
    const fixture = TestBed.createComponent(DfRatingComponent);
    fixture.componentRef.setInput('surfaceId', 'surf1');
    fixture.componentRef.setInput('componentId', 'rating1');
    fixture.componentRef.setInput('props', {
      value: boundProperty(0),
      action: boundProperty({ event: { name: 'rated' } })
    });
    const rendererService = TestBed.inject(A2uiRendererService);
    vi.spyOn(rendererService, 'surfaceGroup', 'get').mockReturnValue(surfaceGroup as never);
    await fixture.whenStable();

    fixture.componentInstance.handleValueChange(4);

    expect(dispatchAction).toHaveBeenCalledWith({ event: { name: 'rated', context: { value: 4 } } }, 'rating1');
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
          updateComponents: { surfaceId: 's', components: [{ component: 'Rating', id: 'root', value: 0, action }] }
        }
      ] as never);
      const fixture = TestBed.createComponent(SurfaceComponent);
      fixture.componentRef.setInput('surfaceId', 's');
      await fixture.whenStable();
      // 1.0 mounts each catalog component in its own a2ui-ng-* host, outside the fixture's debug tree.
      getDebugNode((fixture.nativeElement as HTMLElement).querySelector('df-rating'))!
        .injector.get(DfRatingComponent)
        .handleValueChange(4);
      await fixture.whenStable();
      return actionHandler;
    }

    it('dispatches no action when rendering an empty value: 0', async () => {
      const actionHandler = vi.fn();
      TestBed.configureTestingModule({ providers: [provideDfA2UI({ actionHandler })] });
      TestBed.inject(A2uiRendererService).processMessages([
        { version: '1.0', createSurface: { surfaceId: 's', catalogId: CATALOG_ID } },
        {
          version: '1.0',
          updateComponents: {
            surfaceId: 's',
            components: [{ component: 'Rating', id: 'root', value: 0, action: { event: { name: 'chg' } } }]
          }
        }
      ] as never);
      const fixture = TestBed.createComponent(SurfaceComponent);
      fixture.componentRef.setInput('surfaceId', 's');
      await fixture.whenStable();
      await fixture.whenStable();

      expect(fixture.nativeElement.querySelector('df-rating')).toBeTruthy();
      expect(actionHandler).not.toHaveBeenCalled();
    });

    it('dispatches no action when rendering a value above max, which df-rating would clamp', async () => {
      const actionHandler = vi.fn();
      TestBed.configureTestingModule({ providers: [provideDfA2UI({ actionHandler })] });
      TestBed.inject(A2uiRendererService).processMessages([
        { version: '1.0', createSurface: { surfaceId: 's', catalogId: CATALOG_ID } },
        {
          version: '1.0',
          updateComponents: {
            surfaceId: 's',
            components: [{ component: 'Rating', id: 'root', value: 7, max: 5, action: { event: { name: 'chg' } } }]
          }
        }
      ] as never);
      const fixture = TestBed.createComponent(SurfaceComponent);
      fixture.componentRef.setInput('surfaceId', 's');
      await fixture.whenStable();
      await fixture.whenStable();

      const component = getDebugNode(fixture.nativeElement.querySelector('df-rating'))!.injector.get(DfRatingComponent);
      expect(component.value()).toBe(5);
      expect(actionHandler).not.toHaveBeenCalled();
    });

    it('dispatches no action when an update lowers max below the current value', async () => {
      const actionHandler = vi.fn();
      TestBed.configureTestingModule({ providers: [provideDfA2UI({ actionHandler })] });
      const service = TestBed.inject(A2uiRendererService);
      const components = (max: number) => [
        { component: 'Rating', id: 'root', value: 4, max, action: { event: { name: 'chg' } } }
      ];
      service.processMessages([
        { version: '1.0', createSurface: { surfaceId: 's', catalogId: CATALOG_ID } },
        { version: '1.0', updateComponents: { surfaceId: 's', components: components(5) } }
      ] as never);
      const fixture = TestBed.createComponent(SurfaceComponent);
      fixture.componentRef.setInput('surfaceId', 's');
      await fixture.whenStable();
      service.processMessages([
        { version: '1.0', updateComponents: { surfaceId: 's', components: components(3) } }
      ] as never);
      await fixture.whenStable();
      await fixture.whenStable();

      const component = getDebugNode(fixture.nativeElement.querySelector('df-rating'))!.injector.get(DfRatingComponent);
      expect(component.value()).toBe(3);
      expect(actionHandler).not.toHaveBeenCalled();
    });

    it('keeps the agent event name and adds the value context to an event action', async () => {
      const actionHandler = await change({ event: { name: 'chg' } });

      // The DF rating may also echo the write-back, so look for the call carrying our value.
      expect(actionHandler.mock.calls.map(([action]) => action)).toContainEqual(
        expect.objectContaining({ name: 'chg', context: { value: 4 } })
      );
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
