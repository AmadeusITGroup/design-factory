import { beforeAll, describe, expect, it, vi } from 'vitest';
import { getTestBed, TestBed } from '@angular/core/testing';
import { BrowserTestingModule, platformBrowserTesting } from '@angular/platform-browser/testing';
import { Component, getDebugNode, signal } from '@angular/core';
import { By } from '@angular/platform-browser';
import { A2uiRendererService, A2UI_RENDERER_CONFIG, SurfaceComponent, type BoundProperty } from '@a2ui/angular';
import { DfAccordionItem } from '@design-factory/angular/accordion';
import { provideDfA2UI } from '../../provide-df-a2ui';
import { DfAccordionComponent } from './df-accordion.component';
import { AccordionApi } from './df-accordion.api';

const TESTBED_INIT_SYMBOL = Symbol.for('@angular/cli/testbed-setup');
beforeAll(() => {
  if (!(globalThis as Record<symbol, unknown>)[TESTBED_INIT_SYMBOL]) {
    getTestBed().initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  }
});

function boundProperty<T>(value: T, onUpdate: (v: T) => void = () => {}): BoundProperty<T> {
  return { value: signal(value), raw: value, onUpdate };
}

const TWO_ITEMS = [
  { id: 'overview', title: 'Overview', child: 'overview-body', expanded: true },
  { id: 'details', title: 'Details', child: 'details-body', subtitle: 'More information' }
];

describe('DfAccordionComponent', () => {
  it('renders one DF accordion item per schema item', async () => {
    TestBed.configureTestingModule({
      providers: [A2uiRendererService, { provide: A2UI_RENDERER_CONFIG, useValue: { catalogs: [] } }]
    });
    const fixture = TestBed.createComponent(DfAccordionComponent);
    fixture.componentRef.setInput('surfaceId', 'surf1');
    fixture.componentRef.setInput('componentId', 'accordion1');
    fixture.componentRef.setInput('props', { items: boundProperty(TWO_ITEMS) });
    await fixture.whenStable();

    expect(fixture.debugElement.query(By.css('df-accordion'))).toBeTruthy();
    expect(fixture.debugElement.queryAll(By.css('df-accordion-item')).length).toBe(2);
    expect(fixture.nativeElement.textContent).toContain('Overview');
    expect(fixture.nativeElement.textContent).toContain('Details');
  });

  it('renders the DF accordion ARIA contract (region, headings, aria-expanded)', async () => {
    TestBed.configureTestingModule({
      providers: [A2uiRendererService, { provide: A2UI_RENDERER_CONFIG, useValue: { catalogs: [] } }]
    });
    const fixture = TestBed.createComponent(DfAccordionComponent);
    fixture.componentRef.setInput('surfaceId', 'surf1');
    fixture.componentRef.setInput('componentId', 'accordion1');
    fixture.componentRef.setInput('props', { items: boundProperty(TWO_ITEMS) });
    await fixture.whenStable();

    // df-accordion renders role="region" on its container.
    expect(fixture.debugElement.query(By.css('.df-accordion[role="region"]'))).toBeTruthy();

    // Each item header is role="heading" with aria-level from itemHeadingLevel (default 2).
    const headings = fixture.debugElement.queryAll(By.css('.df-accordion-header[role="heading"]'));
    expect(headings.length).toBe(2);
    expect(headings[0].nativeElement.getAttribute('aria-level')).toBe('2');

    // The toggle button exposes aria-expanded reflecting each item's expanded state
    // (first item expanded: true, second collapsed).
    const buttons = fixture.debugElement.queryAll(By.css('button.df-accordion-button'));
    expect(buttons.length).toBe(2);
    expect(buttons[0].nativeElement.getAttribute('aria-expanded')).toBe('true');
    expect(buttons[1].nativeElement.getAttribute('aria-expanded')).toBe('false');
  });

  it('does not produce duplicate DOM ids for two accordions that share item ids', async () => {
    @Component({
      imports: [DfAccordionComponent],
      template: `
        @for (surfaceId of surfaces; track surfaceId) {
          <df-a2ui-accordion [surfaceId]="surfaceId" componentId="accordion" [props]="props" />
        }
      `
    })
    class TwoAccordionsHost {
      readonly surfaces = ['surfA', 'surfB'];
      readonly props = { items: boundProperty(TWO_ITEMS) };
    }

    TestBed.configureTestingModule({
      providers: [A2uiRendererService, { provide: A2UI_RENDERER_CONFIG, useValue: { catalogs: [] } }]
    });
    const fixture = TestBed.createComponent(TwoAccordionsHost);
    await fixture.whenStable();

    const ids = Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('[id]')).map((el) => el.id);
    expect(fixture.debugElement.queryAll(By.css('df-accordion-item')).length).toBe(4);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('defaults closeOthers to false and itemHeadingLevel to 2', () => {
    TestBed.configureTestingModule({
      providers: [A2uiRendererService, { provide: A2UI_RENDERER_CONFIG, useValue: { catalogs: [] } }]
    });
    const fixture = TestBed.createComponent(DfAccordionComponent);
    fixture.componentRef.setInput('surfaceId', 'surf1');
    fixture.componentRef.setInput('componentId', 'accordion1');
    fixture.componentRef.setInput('props', { items: boundProperty(TWO_ITEMS) });

    expect(fixture.componentInstance.closeOthers()).toBe(false);
    expect(fixture.componentInstance.itemHeadingLevel()).toBe(2);
  });

  it('dispatches an action with item context when expansion changes', () => {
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
    const fixture = TestBed.createComponent(DfAccordionComponent);
    fixture.componentRef.setInput('surfaceId', 'surf1');
    fixture.componentRef.setInput('componentId', 'accordion1');
    fixture.componentRef.setInput('props', {
      items: boundProperty(TWO_ITEMS),
      action: boundProperty({ event: { name: 'accordionChanged' } })
    });
    const rendererService = TestBed.inject(A2uiRendererService);
    vi.spyOn(rendererService, 'surfaceGroup', 'get').mockReturnValue(surfaceGroup as never);

    fixture.componentInstance.handleExpandedChange(TWO_ITEMS[1], 1, true);

    expect(dispatchAction).toHaveBeenCalledWith(
      { event: { name: 'accordionChanged', context: { itemId: 'details', expanded: true } } },
      'accordion1'
    );
  });

  describe('Actions on a real surface', () => {
    const CATALOG_ID = 'https://design-factory.amadeus.net/a2ui/catalogs/df/1.0/catalog.json';

    // The binder resolves `action` to an async closure, so these go through processMessages
    // rather than a hand-made boundProperty.
    async function toggleSecondItem(action: unknown) {
      const actionHandler = vi.fn();
      TestBed.configureTestingModule({ providers: [provideDfA2UI({ actionHandler })] });
      TestBed.inject(A2uiRendererService).processMessages([
        { version: '1.0', createSurface: { surfaceId: 'acc', catalogId: CATALOG_ID } },
        {
          version: '1.0',
          updateComponents: {
            surfaceId: 'acc',
            components: [
              {
                component: 'Accordion',
                id: 'root',
                action,
                items: TWO_ITEMS.map(({ id, title }) => ({ id, title, child: 'body' }))
              },
              { component: 'Divider', id: 'body' }
            ]
          }
        }
      ] as never);
      const fixture = TestBed.createComponent(SurfaceComponent);
      fixture.componentRef.setInput('surfaceId', 'acc');
      await fixture.whenStable();
      // 1.0 mounts each catalog component in its own a2ui-ng-* host, a separate view outside the
      // fixture's debug tree, so reach the DF item through the debug node of its own element.
      const itemElement = (fixture.nativeElement as HTMLElement).querySelectorAll('df-accordion-item')[1];
      await getDebugNode(itemElement)!.injector.get(DfAccordionItem).expand(false);
      await fixture.whenStable();
      return actionHandler;
    }

    it('keeps the agent event name and adds the item context to an event action', async () => {
      const actionHandler = await toggleSecondItem({ event: { name: 'chg' } });

      expect(actionHandler).toHaveBeenCalledTimes(1);
      expect(actionHandler.mock.calls[0][0]).toMatchObject({
        name: 'chg',
        context: { itemId: 'details', expanded: true }
      });
    });

    it('runs a functionCall action instead of dispatching an event', async () => {
      const open = vi.spyOn(window, 'open').mockReturnValue(null);
      const actionHandler = await toggleSecondItem({
        functionCall: { '@call': 'openUrl', args: { url: 'https://example.com/' } }
      });

      expect(open).toHaveBeenCalledWith('https://example.com/', '_blank', 'noopener,noreferrer');
      expect(actionHandler).not.toHaveBeenCalled();
      open.mockRestore();
    });
  });

  describe('Header action on a real surface', () => {
    const CATALOG_ID = 'https://design-factory.amadeus.net/a2ui/catalogs/df/1.0/catalog.json';

    function render(actionHandler = vi.fn()) {
      TestBed.resetTestingModule();
      TestBed.configureTestingModule({ providers: [provideDfA2UI({ actionHandler })] });
      TestBed.inject(A2uiRendererService).processMessages([
        { version: '1.0', createSurface: { surfaceId: 'acc', catalogId: CATALOG_ID } },
        {
          version: '1.0',
          updateComponents: {
            surfaceId: 'acc',
            components: [
              {
                component: 'Accordion',
                id: 'root',
                items: [
                  {
                    id: 'plain',
                    title: 'Plain',
                    child: 'body'
                  },
                  {
                    id: 'with_action',
                    title: 'With action',
                    child: 'body',
                    headerAction: { label: 'Edit', action: { event: { name: 'editSection' } } }
                  }
                ]
              },
              { component: 'Divider', id: 'body' }
            ]
          }
        }
      ] as never);
      const fixture = TestBed.createComponent(SurfaceComponent);
      fixture.componentRef.setInput('surfaceId', 'acc');
      return { fixture, actionHandler };
    }

    it('renders the interactive DF item only for an item with a header action', async () => {
      const { fixture } = render();
      await fixture.whenStable();
      const root = fixture.nativeElement as HTMLElement;

      expect(root.querySelectorAll('df-accordion-item').length).toBe(1);
      expect(root.querySelectorAll('df-accordion-item-interactive').length).toBe(1);
      const button = root.querySelector('df-accordion-item-interactive .df-accordion-interactive-content button');
      expect(button?.textContent?.trim()).toBe('Edit');
    });

    it('fires the header action with the item id and does not toggle the item', async () => {
      const { fixture, actionHandler } = render();
      await fixture.whenStable();
      const root = fixture.nativeElement as HTMLElement;

      (
        root.querySelector('df-accordion-item-interactive .df-accordion-interactive-content button') as HTMLElement
      ).click();
      await vi.waitFor(() => expect(actionHandler).toHaveBeenCalledTimes(1));
      expect(actionHandler.mock.calls[0][0]).toMatchObject({ name: 'editSection', context: { itemId: 'with_action' } });
      expect(
        root.querySelector('df-accordion-item-interactive .df-accordion-toggle')?.getAttribute('aria-expanded')
      ).toBe('false');
    });
  });

  it('keeps items without headerAction valid and rejects a header action without a label', () => {
    expect(
      AccordionApi.schema.safeParse({ items: [{ title: 'A', child: 'x', headerAction: { action: {} } }] }).success
    ).toBe(false);
  });
});
