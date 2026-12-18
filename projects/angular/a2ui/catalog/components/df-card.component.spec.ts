import { beforeAll, describe, expect, it, vi } from 'vitest';
import { getTestBed, TestBed } from '@angular/core/testing';
import { BrowserTestingModule, platformBrowserTesting } from '@angular/platform-browser/testing';
import { signal } from '@angular/core';
import { By } from '@angular/platform-browser';
import { A2uiRendererService, A2UI_RENDERER_CONFIG, SurfaceComponent, type BoundProperty } from '@a2ui/angular';
import { provideDfA2UI } from '../../provide-df-a2ui';
import { DfCardComponent } from './df-card.component';
import { DfCardApi } from './df-card.api';

const TESTBED_INIT_SYMBOL = Symbol.for('@angular/cli/testbed-setup');
beforeAll(() => {
  if (!(globalThis as Record<symbol, unknown>)[TESTBED_INIT_SYMBOL]) {
    getTestBed().initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  }
});

function boundProperty<T>(value: T, onUpdate: (v: T) => void = () => {}): BoundProperty<T> {
  return { value: signal(value), raw: value, onUpdate };
}

describe('DfCardComponent', () => {
  it('renders a DF card shell with df-card-body', async () => {
    TestBed.configureTestingModule({
      providers: [A2uiRendererService, { provide: A2UI_RENDERER_CONFIG, useValue: { catalogs: [] } }]
    });
    const fixture = TestBed.createComponent(DfCardComponent);
    fixture.componentRef.setInput('surfaceId', 'surf1');
    fixture.componentRef.setInput('componentId', 'card1');
    fixture.componentRef.setInput('props', {});
    await fixture.whenStable();

    expect(fixture.debugElement.query(By.css('df-card'))).toBeTruthy();
    expect(fixture.debugElement.query(By.css('df-card > df-card-body'))).toBeTruthy();
    // No title -> no header rendered.
    expect(fixture.debugElement.query(By.css('df-card-header'))).toBeNull();
  });

  it('renders the header with title and subtitle when set', async () => {
    TestBed.configureTestingModule({
      providers: [A2uiRendererService, { provide: A2UI_RENDERER_CONFIG, useValue: { catalogs: [] } }]
    });
    const fixture = TestBed.createComponent(DfCardComponent);
    fixture.componentRef.setInput('surfaceId', 'surf1');
    fixture.componentRef.setInput('componentId', 'card1');
    fixture.componentRef.setInput('props', {
      title: boundProperty('Card title'),
      subtitle: boundProperty('Supporting subtitle')
    });
    await fixture.whenStable();

    const header = fixture.debugElement.query(By.css('df-card > df-card-header'));
    expect(header).toBeTruthy();
    expect(header.nativeElement.textContent).toContain('Card title');
    const subtitle = fixture.debugElement.query(By.css('df-card-header > df-card-subtitle'));
    expect(subtitle).toBeTruthy();
    expect(subtitle.nativeElement.textContent).toContain('Supporting subtitle');
  });

  it('omits the subtitle when only a title is set', async () => {
    TestBed.configureTestingModule({
      providers: [A2uiRendererService, { provide: A2UI_RENDERER_CONFIG, useValue: { catalogs: [] } }]
    });
    const fixture = TestBed.createComponent(DfCardComponent);
    fixture.componentRef.setInput('surfaceId', 'surf1');
    fixture.componentRef.setInput('componentId', 'card1');
    fixture.componentRef.setInput('props', { title: boundProperty('Only a title') });
    await fixture.whenStable();

    expect(fixture.debugElement.query(By.css('df-card-header'))).toBeTruthy();
    expect(fixture.debugElement.query(By.css('df-card-subtitle'))).toBeNull();
  });

  it('renders media, caption and actions slots when set', async () => {
    TestBed.configureTestingModule({
      providers: [A2uiRendererService, { provide: A2UI_RENDERER_CONFIG, useValue: { catalogs: [] } }]
    });
    const fixture = TestBed.createComponent(DfCardComponent);
    fixture.componentRef.setInput('surfaceId', 'surf1');
    fixture.componentRef.setInput('componentId', 'card1');
    fixture.componentRef.setInput('props', {
      media: boundProperty('media-key'),
      child: boundProperty('body-key'),
      caption: boundProperty('caption-key'),
      actions: boundProperty('actions-key')
    });
    await fixture.whenStable();

    expect(fixture.debugElement.query(By.css('[dfCardMedia] a2ui-v09-component-host'))).toBeTruthy();
    expect(fixture.debugElement.query(By.css('df-card-body > a2ui-v09-component-host'))).toBeTruthy();
    expect(fixture.debugElement.query(By.css('df-card-caption a2ui-v09-component-host'))).toBeTruthy();
    expect(fixture.debugElement.query(By.css('df-card-actions a2ui-v09-component-host'))).toBeTruthy();
  });

  it('falls back to the component host for a non-Image media child', async () => {
    TestBed.configureTestingModule({
      providers: [A2uiRendererService, { provide: A2UI_RENDERER_CONFIG, useValue: { catalogs: [] } }]
    });
    const fixture = TestBed.createComponent(DfCardComponent);
    fixture.componentRef.setInput('surfaceId', 'surf1');
    fixture.componentRef.setInput('componentId', 'card1');
    fixture.componentRef.setInput('props', { media: boundProperty('media-key') });
    await fixture.whenStable();

    expect(fixture.debugElement.query(By.css('div[dfCardMedia] a2ui-v09-component-host'))).toBeTruthy();
    expect(fixture.debugElement.query(By.css('df-card img[dfCardMedia]'))).toBeNull();
  });

  describe('Image media on a real surface', () => {
    const CATALOG_ID = 'https://design-factory.amadeus.net/a2ui/catalogs/df/1.0/catalog.json';

    function renderSurface(components: Record<string, unknown>[], dataModel?: Record<string, unknown>) {
      TestBed.configureTestingModule({ providers: [provideDfA2UI()] });
      const service = TestBed.inject(A2uiRendererService);
      service.processMessages([
        { version: '1.0', createSurface: { surfaceId: 'cards', catalogId: CATALOG_ID } },
        ...(dataModel
          ? [{ version: '1.0', updateDataModel: { surfaceId: 'cards', path: '/', value: dataModel } }]
          : []),
        { version: '1.0', updateComponents: { surfaceId: 'cards', components } }
      ] as never);
      const fixture = TestBed.createComponent(SurfaceComponent);
      fixture.componentRef.setInput('surfaceId', 'cards');
      return fixture;
    }

    it('renders a native img[dfCardMedia] with src, alt and object-fit', async () => {
      const fixture = renderSurface([
        { component: 'Card', id: 'root', media: 'img', child: 'body' },
        { component: 'Image', id: 'img', url: 'assets/x.webp', description: 'A photo', fit: 'scaleDown' },
        { component: 'Text', id: 'body', text: 'Body' }
      ]);
      await fixture.whenStable();

      // 1.0 mounts the card in an a2ui-ng-* host outside the fixture's debug tree: query the DOM.
      const img = fixture.nativeElement.querySelector('df-card img[dfCardMedia]') as HTMLImageElement | null;
      expect(img).toBeTruthy();
      expect(img!.getAttribute('src')).toBe('assets/x.webp');
      expect(img!.getAttribute('alt')).toBe('A photo');
      expect(img!.style.objectFit).toBe('scale-down');
      // DfCardMedia stamps .df-card-media on the real img, so DF's own media styling applies.
      expect(img!.classList.contains('df-card-media')).toBe(true);
      expect(fixture.nativeElement.querySelector('df-card [dfCardMedia] a2ui-v09-component-host')).toBeNull();
    });

    it('renders an Image with an @accessibility envelope through the component host, which applies it', async () => {
      const fixture = renderSurface([
        { component: 'Card', id: 'root', media: 'img', child: 'body' },
        {
          component: 'Image',
          id: 'img',
          url: 'assets/x.webp',
          description: 'A photo',
          '@accessibility': { hidden: true }
        },
        { component: 'Text', id: 'body', text: 'Body' }
      ]);
      await fixture.whenStable();

      expect(fixture.nativeElement.querySelector('df-card img[dfCardMedia]')).toBeNull();
      expect(fixture.nativeElement.querySelector('df-card [dfCardMedia] a2ui-v09-component-host')).toBeTruthy();
    });

    it('applies weight as flex on the df-card element', async () => {
      const fixture = renderSurface([
        { component: 'Card', id: 'root', child: 'body', weight: 2 },
        { component: 'Text', id: 'body', text: 'Body' }
      ]);
      await fixture.whenStable();

      expect((fixture.nativeElement.querySelector('df-card') as HTMLElement).style.flex).toContain('2');
    });

    it('resolves a bound url against the card data context (a List row), and follows updates', async () => {
      renderSurface(
        [
          { component: 'Card', id: 'card', media: 'img', child: 'body' },
          { component: 'Image', id: 'img', url: { '@path': 'src' }, description: { '@path': 'alt' } },
          { component: 'Text', id: 'body', text: 'Body' }
        ],
        {
          rows: [
            { src: 'a.webp', alt: 'A' },
            { src: 'b.webp', alt: 'B' }
          ]
        }
      );
      // A List template renders each row's card with basePath /rows/<i>.
      const fixture = TestBed.createComponent(DfCardComponent);
      fixture.componentRef.setInput('surfaceId', 'cards');
      fixture.componentRef.setInput('componentId', 'card');
      fixture.componentRef.setInput('dataContextPath', '/rows/1');
      // No child: only the media slot is under test (basic Text styles need a full document).
      fixture.componentRef.setInput('props', { media: boundProperty('img') });
      await fixture.whenStable();

      const img = () =>
        fixture.debugElement.query(By.css('df-card img[dfCardMedia]')).nativeElement as HTMLImageElement;
      expect(img().getAttribute('src')).toBe('b.webp');
      expect(img().getAttribute('alt')).toBe('B');

      TestBed.inject(A2uiRendererService).processMessages([
        { version: '1.0', updateDataModel: { surfaceId: 'cards', path: '/rows/1/src', value: 'c.webp' } }
      ] as never);
      await fixture.whenStable();
      expect(img().getAttribute('src')).toBe('c.webp');
    });
  });

  it('omits media, caption and actions slots when unset', async () => {
    TestBed.configureTestingModule({
      providers: [A2uiRendererService, { provide: A2UI_RENDERER_CONFIG, useValue: { catalogs: [] } }]
    });
    const fixture = TestBed.createComponent(DfCardComponent);
    fixture.componentRef.setInput('surfaceId', 'surf1');
    fixture.componentRef.setInput('componentId', 'card1');
    fixture.componentRef.setInput('props', { child: boundProperty('body-key') });
    await fixture.whenStable();

    expect(fixture.debugElement.query(By.css('[dfCardMedia]'))).toBeNull();
    expect(fixture.debugElement.query(By.css('df-card-caption'))).toBeNull();
    expect(fixture.debugElement.query(By.css('df-card-actions'))).toBeNull();
  });

  it('renders the component host when child is set', async () => {
    TestBed.configureTestingModule({
      providers: [A2uiRendererService, { provide: A2UI_RENDERER_CONFIG, useValue: { catalogs: [] } }]
    });
    const fixture = TestBed.createComponent(DfCardComponent);
    fixture.componentRef.setInput('surfaceId', 'surf1');
    fixture.componentRef.setInput('componentId', 'card1');
    fixture.componentRef.setInput('props', { child: boundProperty('child-component-key') });
    await fixture.whenStable();

    expect(fixture.debugElement.query(By.css('a2ui-v09-component-host'))).toBeTruthy();
    expect(fixture.componentInstance.child()?.id).toBe('child-component-key');
  });

  it('accepts a Child reference as resolved by the binder', async () => {
    TestBed.configureTestingModule({
      providers: [A2uiRendererService, { provide: A2UI_RENDERER_CONFIG, useValue: { catalogs: [] } }]
    });
    const fixture = TestBed.createComponent(DfCardComponent);
    fixture.componentRef.setInput('surfaceId', 'surf1');
    fixture.componentRef.setInput('componentId', 'card1');
    const ref = { id: 'body', basePath: '/rows/0' };
    fixture.componentRef.setInput('props', { child: boundProperty(ref) });
    await fixture.whenStable();

    expect(fixture.componentInstance.child()).toEqual(ref);
  });

  it('omits the component host when child is absent', async () => {
    TestBed.configureTestingModule({
      providers: [A2uiRendererService, { provide: A2UI_RENDERER_CONFIG, useValue: { catalogs: [] } }]
    });
    const fixture = TestBed.createComponent(DfCardComponent);
    fixture.componentRef.setInput('surfaceId', 'surf1');
    fixture.componentRef.setInput('componentId', 'card1');
    fixture.componentRef.setInput('props', {});
    await fixture.whenStable();

    expect(fixture.debugElement.query(By.css('a2ui-v09-component-host'))).toBeNull();
  });

  describe('Interactive variants on a real surface', () => {
    const CATALOG_ID = 'https://design-factory.amadeus.net/a2ui/catalogs/df/1.0/catalog.json';

    function render(
      components: Record<string, unknown>[],
      dataModel: Record<string, unknown> = {},
      actionHandler = vi.fn()
    ) {
      TestBed.resetTestingModule();
      TestBed.configureTestingModule({ providers: [provideDfA2UI({ actionHandler })] });
      const service = TestBed.inject(A2uiRendererService);
      service.processMessages([
        { version: '1.0', createSurface: { surfaceId: 'cards', catalogId: CATALOG_ID } },
        { version: '1.0', updateDataModel: { surfaceId: 'cards', path: '/', value: dataModel } },
        {
          version: '1.0',
          updateComponents: {
            surfaceId: 'cards',
            components: [
              {
                component: 'Column',
                id: 'root',
                children: components.filter((c) => c['component'] === 'Card').map((c) => c['id'])
              },
              ...components,
              { component: 'Divider', id: 'body' }
            ]
          }
        }
      ] as never);
      const fixture = TestBed.createComponent(SurfaceComponent);
      fixture.componentRef.setInput('surfaceId', 'cards');
      const dataModelOf = () => service.surfaceGroup.getSurface('cards')!.dataModel;
      return { fixture, actionHandler, dataModelOf };
    }

    it('renders variant button as button[dfCardButton] that fires the action', async () => {
      const { fixture, actionHandler } = render([
        {
          component: 'Card',
          id: 'c',
          child: 'body',
          variant: 'button',
          title: 'Open the offer',
          actions: 'x',
          action: { event: { name: 'openOffer' } }
        }
      ]);
      await fixture.whenStable();

      const button = fixture.nativeElement.querySelector('button[dfCardButton]') as HTMLButtonElement;
      expect(button).toBeTruthy();
      expect(button.type).toBe('button');
      // DF guidelines: no interactive content inside a clickable card, so actions is not rendered.
      expect(fixture.nativeElement.querySelector('df-card-actions')).toBeNull();
      button.click();
      await vi.waitFor(() => expect(actionHandler).toHaveBeenCalledTimes(1));
      expect(actionHandler.mock.calls[0][0]).toMatchObject({ name: 'openOffer' });
    });

    it('does not fire the action of a disabled button card', async () => {
      const { fixture, actionHandler } = render([
        {
          component: 'Card',
          id: 'c',
          child: 'body',
          variant: 'button',
          title: 'Sold out',
          disabled: true,
          action: { event: { name: 'x' } }
        }
      ]);
      await fixture.whenStable();

      (fixture.nativeElement.querySelector('button[dfCardButton]') as HTMLButtonElement).click();
      await fixture.whenStable();
      expect(actionHandler).not.toHaveBeenCalled();
    });

    it('renders variant checkbox with a native checkbox named by the header, bound both ways', async () => {
      const { fixture, dataModelOf } = render(
        [
          {
            component: 'Card',
            id: 'c',
            child: 'body',
            variant: 'checkbox',
            title: 'Lounge access',
            checked: { '@path': 'lounge' }
          }
        ],
        { lounge: false }
      );
      await fixture.whenStable();

      const input = fixture.nativeElement.querySelector('df-card-checkbox input[type=checkbox]') as HTMLInputElement;
      expect(input).toBeTruthy();
      expect(input.checked).toBe(false);
      expect(input.getAttribute('aria-labelledby')).toBeTruthy();

      input.click();
      await fixture.whenStable();
      expect(dataModelOf().get('/lounge')).toBe(true);

      dataModelOf().set('/lounge', false);
      await fixture.whenStable();
      expect(input.checked).toBe(false);
    });

    it('forwards @accessibility.label to the native checkbox and hides the indicator on request', async () => {
      const { fixture } = render([
        {
          component: 'Card',
          id: 'c',
          child: 'body',
          variant: 'checkbox',
          title: 'Lounge access',
          hideIndicator: true,
          checked: false,
          '@accessibility': { label: 'Add lounge access' }
        }
      ]);
      await fixture.whenStable();

      const input = fixture.nativeElement.querySelector('df-card-checkbox input[type=checkbox]') as HTMLInputElement;
      expect(input.getAttribute('aria-label')).toBe('Add lounge access');
      expect(fixture.nativeElement.querySelector('df-card-checkbox.df-card-hide-indicator')).toBeTruthy();
    });

    it('renders variant radio cards that share one data model path and one native name', async () => {
      const { fixture, dataModelOf } = render(
        [
          {
            component: 'Card',
            id: 'a',
            child: 'body',
            variant: 'radio',
            title: 'Economy',
            value: 'eco',
            selectedValue: { '@path': 'fare' }
          },
          {
            component: 'Card',
            id: 'b',
            child: 'body',
            variant: 'radio',
            title: 'Business',
            value: 'biz',
            selectedValue: { '@path': 'fare' }
          }
        ],
        { fare: 'eco' }
      );
      await fixture.whenStable();

      const inputs = Array.from<HTMLInputElement>(
        fixture.nativeElement.querySelectorAll('df-card-radio input[type=radio]')
      );
      expect(inputs.length).toBe(2);
      expect(inputs[0].name).toBe(inputs[1].name);
      expect(inputs.map((i) => i.checked)).toEqual([true, false]);

      inputs[1].click();
      await fixture.whenStable();
      expect(dataModelOf().get('/fare')).toBe('biz');
      expect(inputs.map((i) => i.checked)).toEqual([false, true]);
    });

    it('accepts the new props in the schema and rejects an unknown variant', () => {
      expect(
        DfCardApi.schema.safeParse({
          child: 'x',
          variant: 'radio',
          value: 'a',
          selectedValue: 'a',
          hideIndicator: true
        }).success
      ).toBe(true);
      expect(DfCardApi.schema.safeParse({ child: 'x', variant: 'link' }).success).toBe(false);
    });
  });
});
