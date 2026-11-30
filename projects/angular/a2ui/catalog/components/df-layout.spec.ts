import { beforeAll, describe, expect, it } from 'vitest';
import { getTestBed, TestBed } from '@angular/core/testing';
import { BrowserTestingModule, platformBrowserTesting } from '@angular/platform-browser/testing';
import { A2uiRendererService, SurfaceComponent } from '@a2ui/angular';
import { provideDfA2UI } from '../../provide-df-a2ui';

const TESTBED_INIT_SYMBOL = Symbol.for('@angular/cli/testbed-setup');
beforeAll(() => {
  if (!(globalThis as Record<symbol, unknown>)[TESTBED_INIT_SYMBOL]) {
    getTestBed().initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  }
});

const CATALOG_ID = 'https://design-factory.amadeus.net/a2ui/catalogs/df/1.0/catalog.json';

// Lit elements render after the Angular stability: let them update.
const settle = () => new Promise((resolve) => setTimeout(resolve, 50));

// Row, Column and List use the upstream renderers: the children's weight must reach a flex item of the container.
describe('Layout components (upstream renderers)', () => {
  async function render(container: Record<string, unknown>) {
    TestBed.configureTestingModule({ providers: [provideDfA2UI()] });
    TestBed.inject(A2uiRendererService).processMessages([
      { version: '1.0', createSurface: { surfaceId: 'layout', catalogId: CATALOG_ID } },
      {
        version: '1.0',
        updateComponents: {
          surfaceId: 'layout',
          components: [
            { id: 'root', '@accessibility': { label: 'Layout label' }, ...container },
            { id: 'one', component: 'Text', text: 'One', weight: 1 },
            { id: 'two', component: 'Text', text: 'Two', weight: 2 }
          ]
        }
      }
    ] as never);
    const fixture = TestBed.createComponent(SurfaceComponent);
    fixture.componentRef.setInput('surfaceId', 'layout');
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    await settle();
    return fixture.nativeElement as HTMLElement;
  }

  it.each([
    ['Row', 'row'],
    ['Column', 'column']
  ])('%s (%s): a named container is a labelled group', async (component, direction) => {
    const dom = await render({ component, children: ['one', 'two'] });
    const container = dom.querySelector(`a2ui-basic-${direction}`) as HTMLElement;

    // A named container is a labelled group on the element that lays out the children.
    expect(container.getAttribute('role')).toBe('group');
    expect(container.getAttribute('aria-label')).toBe('Layout label');
  });

  it.each(['Row', 'Column'])('%s: unequal weights are set as flex on each child', async (component) => {
    const dom = await render({ component, children: ['one', 'two'] });
    const flexes = Array.from(dom.querySelectorAll<HTMLElement>('a2ui-basic-text')).map(
      (e) => e.style.flex.split(' ')[0]
    );

    expect(flexes).toEqual(['1', '2']);
  });

  it('List renders one list item per entry of the data model', async () => {
    TestBed.configureTestingModule({ providers: [provideDfA2UI()] });
    TestBed.inject(A2uiRendererService).processMessages([
      { version: '1.0', createSurface: { surfaceId: 'list', catalogId: CATALOG_ID } },
      {
        version: '1.0',
        updateComponents: {
          surfaceId: 'list',
          components: [
            { id: 'root', component: 'List', children: { componentId: 'item', path: '/items' } },
            { id: 'item', component: 'Text', text: { '@path': 'text' } }
          ]
        }
      },
      { version: '1.0', updateDataModel: { surfaceId: 'list', path: '/items', value: [{ text: 'A' }, { text: 'B' }] } }
    ] as never);
    const fixture = TestBed.createComponent(SurfaceComponent);
    fixture.componentRef.setInput('surfaceId', 'list');
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    const list = fixture.nativeElement.querySelector('a2ui-list') as HTMLElement;
    expect((list.shadowRoot ?? list).querySelectorAll('[role="listitem"]').length).toBe(2);
  });
});
