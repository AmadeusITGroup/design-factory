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

function createRating(props: Record<string, unknown>) {
  TestBed.configureTestingModule({
    providers: [A2uiRendererService, { provide: A2UI_RENDERER_CONFIG, useValue: { catalogs: [] } }]
  });
  const fixture = TestBed.createComponent(DfRatingComponent);
  fixture.componentRef.setInput('surfaceId', 'surf1');
  fixture.componentRef.setInput('componentId', 'rating1');
  fixture.componentRef.setInput('props', props);
  return fixture;
}

async function renderRating(props: Record<string, unknown>) {
  const fixture = createRating(props);
  await fixture.whenStable();
  return fixture;
}

const CATALOG_ID = 'https://design-factory.amadeus.net/a2ui/catalogs/df/1.0/catalog.json';

// Goes through processMessages so the binder resolves actions and `@checks` like on a real surface.
async function mountSurface(components: Record<string, unknown>[]) {
  const actionHandler = vi.fn();
  TestBed.configureTestingModule({ providers: [provideDfA2UI({ actionHandler })] });
  const service = TestBed.inject(A2uiRendererService);
  service.processMessages([
    { version: '1.0', createSurface: { surfaceId: 's', catalogId: CATALOG_ID } },
    { version: '1.0', updateComponents: { surfaceId: 's', components } }
  ] as never);
  const fixture = TestBed.createComponent(SurfaceComponent);
  fixture.componentRef.setInput('surfaceId', 's');
  await fixture.whenStable();
  return { actionHandler, service, fixture };
}

describe('DfRatingComponent', () => {
  it('renders a df-rating with the mapped value and max', async () => {
    const fixture = await renderRating({
      value: boundProperty(3),
      max: boundProperty(5),
      showValue: boundProperty(true)
    });

    const rating = fixture.debugElement.query(By.css('df-rating'));
    expect(rating).toBeTruthy();
    // Five stars rendered for max=5.
    expect(fixture.debugElement.queryAll(By.css('.df-rating-star')).length).toBe(5);
    expect(fixture.componentInstance.value()).toBe(3);
    expect(fixture.componentInstance.max()).toBe(5);
  });

  it('puts the weight on a wrapper div, not on the inline df-rating host', async () => {
    const fixture = await renderRating({ value: boundProperty(3), weight: boundProperty(2) });

    const rating = fixture.debugElement.query(By.css('df-rating')).nativeElement as HTMLElement;
    expect(rating.style.flex).toBe('');
    expect((rating.closest('div') as HTMLElement).style.flex.split(' ')[0]).toBe('2');
  });

  describe('Form field', () => {
    it('renders the label and description through df-form-field, df-label and df-hint', async () => {
      const fixture = await renderRating({
        value: boundProperty(3),
        label: boundProperty('Rate your flight'),
        description: boundProperty('1 = Poor, 5 = Excellent')
      });
      const dom = fixture.nativeElement as HTMLElement;
      const rating = dom.querySelector('df-rating') as HTMLElement;

      expect(dom.querySelector('df-form-field df-label')?.textContent).toContain('Rate your flight');
      expect(dom.querySelector('df-form-field df-hint')?.textContent).toContain('1 = Poor, 5 = Excellent');
      // The label names the rating, and the hint describes it.
      expect(rating.getAttribute('aria-labelledby')).toBe(dom.querySelector('label.df-label')?.id);
      expect(rating.getAttribute('aria-describedby')).toContain(dom.querySelector('df-hint')!.id);
    });

    it('lets @accessibility.label win over the visible label', async () => {
      const fixture = await renderRating({
        value: boundProperty(3),
        label: boundProperty('Rate your flight'),
        '@accessibility': boundProperty({ label: 'Flight score' })
      });
      const rating = (fixture.nativeElement as HTMLElement).querySelector('df-rating') as HTMLElement;

      expect(rating.getAttribute('aria-label')).toBe('Flight score');
      expect(rating.getAttribute('aria-labelledby')).toBeNull();
    });

    it('renders no label or hint when none is given', async () => {
      const fixture = await renderRating({ value: boundProperty(3) });
      const dom = fixture.nativeElement as HTMLElement;

      expect(dom.querySelector('df-label')).toBeNull();
      expect(dom.querySelector('df-hint')).toBeNull();
    });

    it('shows the message of a failing @checks rule through df-error and marks the rating invalid', async () => {
      const { fixture } = await mountSurface([
        {
          component: 'Rating',
          id: 'root',
          label: 'Rate your flight',
          value: { '@path': '/score' },
          '@checks': [
            {
              condition: { '@call': 'required', args: { value: { '@path': '/score' } } },
              message: 'A rating is required'
            }
          ]
        }
      ]);
      const dom = fixture.nativeElement as HTMLElement;
      const rating = dom.querySelector('df-rating') as HTMLElement;

      expect(dom.querySelector('df-form-field df-error')?.textContent).toContain('A rating is required');
      expect(rating.classList).toContain('df-rating-invalid');
      expect(rating.getAttribute('aria-invalid')).toBe('true');
      // The error text is described once: every described-by id resolves, and no described element contains
      // another one (a2uiValidationErrors on df-error would add its host id next to the inner .df-error id).
      const ids = rating.getAttribute('aria-describedby')!.split(' ');
      const described = ids.map((id) => dom.querySelector<HTMLElement>(`[id="${id}"]`));
      expect(described.every(Boolean), ids.join(' ')).toBe(true);
      expect(ids).toContain(dom.querySelector('.df-error')!.id);
      for (const outer of described) {
        for (const inner of described) {
          expect(outer !== inner && outer!.contains(inner)).toBe(false);
        }
      }
    });

    it('shows no error when the @checks rule passes', async () => {
      const { service, fixture } = await mountSurface([
        {
          component: 'Rating',
          id: 'root',
          value: { '@path': '/score' },
          '@checks': [
            { condition: { '@call': 'required', args: { value: { '@path': '/score' } } }, message: 'Required' }
          ]
        }
      ]);
      service.processMessages([
        { version: '1.0', updateDataModel: { surfaceId: 's', path: '/score', value: 4 } }
      ] as never);
      await fixture.whenStable();
      const dom = fixture.nativeElement as HTMLElement;

      expect(dom.querySelector('df-error')).toBeNull();
      expect(dom.querySelector('df-rating')?.getAttribute('aria-describedby')).toBeNull();
      expect(dom.querySelector('df-rating')?.classList).not.toContain('df-rating-invalid');
    });
  });

  it('forwards readonly, resettable, showValue and disabled to df-rating', async () => {
    const fixture = await renderRating({
      value: boundProperty(2),
      readonly: boundProperty(true),
      resettable: boundProperty(true),
      showValue: boundProperty(true),
      disabled: boundProperty(true)
    });

    const rating = getDebugNode(fixture.debugElement.query(By.css('df-rating')).nativeElement)!.injector.get(DfRating);
    expect(rating.readonly()).toBe(true);
    expect(rating.resettable()).toBe(true);
    expect(rating.showValue()).toBe(true);
    expect(rating.disabled()).toBe(true);
  });

  it('clamps a value above max, and renders 0 as an empty rating', () => {
    const fixture = createRating({ value: boundProperty(9), max: boundProperty(4) });
    expect(fixture.componentInstance.value()).toBe(4);

    fixture.componentRef.setInput('props', { value: boundProperty(0) });
    expect(fixture.componentInstance.value()).toBeNull();
  });

  it('defaults value to null (empty rating) and max to 5, clamping an invalid max', () => {
    const fixture = createRating({ value: boundProperty(undefined), max: boundProperty(-2) });

    expect(fixture.componentInstance.value()).toBeNull();
    expect(fixture.componentInstance.max()).toBe(5);
  });

  it('writes the new value back through onUpdate when changed', async () => {
    const onUpdate = vi.fn();
    const fixture = await renderRating({ value: boundProperty(2, onUpdate) });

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

    const fixture = createRating({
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
    async function change(action: unknown) {
      const { actionHandler, fixture } = await mountSurface([{ component: 'Rating', id: 'root', value: 0, action }]);
      // 1.0 mounts each catalog component in its own a2ui-ng-* host, outside the fixture's debug tree.
      getDebugNode((fixture.nativeElement as HTMLElement).querySelector('df-rating'))!
        .injector.get(DfRatingComponent)
        .handleValueChange(4);
      await fixture.whenStable();
      return actionHandler;
    }

    it('dispatches no action when rendering an empty value: 0', async () => {
      const { actionHandler, fixture } = await mountSurface([
        { component: 'Rating', id: 'root', value: 0, action: { event: { name: 'chg' } } }
      ]);
      await fixture.whenStable();

      expect(fixture.nativeElement.querySelector('df-rating')).toBeTruthy();
      expect(actionHandler).not.toHaveBeenCalled();
    });

    it('dispatches no action when rendering a value above max, which df-rating would clamp', async () => {
      const { actionHandler, fixture } = await mountSurface([
        { component: 'Rating', id: 'root', value: 7, max: 5, action: { event: { name: 'chg' } } }
      ]);
      await fixture.whenStable();

      const component = getDebugNode(fixture.nativeElement.querySelector('df-rating'))!.injector.get(DfRatingComponent);
      expect(component.value()).toBe(5);
      expect(actionHandler).not.toHaveBeenCalled();
    });

    it('dispatches no action when an update lowers max below the current value', async () => {
      const components = (max: number) => [
        { component: 'Rating', id: 'root', value: 4, max, action: { event: { name: 'chg' } } }
      ];
      const { actionHandler, service, fixture } = await mountSurface(components(5));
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
