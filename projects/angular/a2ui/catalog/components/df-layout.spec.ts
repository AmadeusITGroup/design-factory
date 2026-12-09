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

type Lit = HTMLElement & { updateComplete?: Promise<unknown> };

// All the elements of the tree, including the ones in shadow roots.
const allElements = (root: ParentNode): Lit[] =>
  Array.from(root.querySelectorAll<Lit>('*')).flatMap((el) => [
    el,
    ...(el.shadowRoot ? allElements(el.shadowRoot) : [])
  ]);

// Lit elements render after the Angular stability: wait for their updateComplete (children render once
// their parent has updated, so repeat until no new element shows up).
async function settle(root: HTMLElement) {
  const done = new Set<Lit>();
  for (let pending = allElements(root).filter((el) => !done.has(el)); pending.length;) {
    for (const el of pending) await el.updateComplete;
    pending.forEach((el) => done.add(el));
    pending = allElements(root).filter((el) => !done.has(el));
  }
}

const labelledTexts = [
  { id: 'one', component: 'Text', text: 'One', weight: 1 },
  { id: 'two', component: 'Text', text: 'Two', weight: 2 }
];

// Row, Column and List use the upstream renderers: the children's weight must reach a flex item of the container.
describe('Layout components (upstream renderers)', () => {
  async function render(container: Record<string, unknown>, extra: unknown[] = labelledTexts, updates: unknown[] = []) {
    TestBed.configureTestingModule({ providers: [provideDfA2UI()] });
    TestBed.inject(A2uiRendererService).processMessages([
      { version: '1.0', createSurface: { surfaceId: 'layout', catalogId: CATALOG_ID } },
      {
        version: '1.0',
        updateComponents: {
          surfaceId: 'layout',
          components: [{ id: 'root', '@accessibility': { label: 'Layout label' }, ...container }, ...extra]
        }
      },
      ...updates
    ] as never);
    const fixture = TestBed.createComponent(SurfaceComponent);
    fixture.componentRef.setInput('surfaceId', 'layout');
    await fixture.whenStable();
    const dom = fixture.nativeElement as HTMLElement;
    await settle(dom);
    return dom;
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

  it.each([
    ['Row', 'row', 'justify', 'spaceBetween', 'justifyContent', 'space-between'],
    ['Row', 'row', 'align', 'end', 'alignItems', 'flex-end'],
    ['Column', 'column', 'justify', 'center', 'justifyContent', 'center'],
    ['Column', 'column', 'align', 'start', 'alignItems', 'flex-start']
  ])('%s: %s=%s reaches the rendered style', async (component, tag, prop, value, cssProp, expected) => {
    const dom = await render({ component, children: ['one', 'two'], [prop]: value });
    const container = dom.querySelector<HTMLElement>(`a2ui-basic-${tag}`) as HTMLElement;

    expect(container.style[cssProp as 'justifyContent' | 'alignItems']).toBe(expected);
  });

  describe('List', () => {
    const listComponents = [{ id: 'item', component: 'Text', text: { '@path': 'text' } }];
    const items = {
      version: '1.0',
      updateDataModel: { surfaceId: 'layout', path: '/items', value: [{ text: 'A' }, { text: 'B' }] }
    };
    const renderList = (props: Record<string, unknown> = {}) =>
      render({ component: 'List', children: { componentId: 'item', path: '/items' }, ...props }, listComponents, [
        items
      ]);

    it('renders one list item per entry of the data model', async () => {
      const dom = await renderList();
      const list = dom.querySelector('a2ui-list') as HTMLElement;

      expect((list.shadowRoot ?? list).querySelectorAll('[role="listitem"]').length).toBe(2);
    });

    it('exposes its label on the list element', async () => {
      const dom = await renderList();
      const list = dom.querySelector('a2ui-list') as HTMLElement;

      expect((list.shadowRoot ?? list).querySelector('[role="list"]')?.getAttribute('aria-label')).toBe('Layout label');
    });

    it('sets its weight as flex on the list', async () => {
      const dom = await renderList({ weight: 3 });

      expect((dom.querySelector('a2ui-list') as HTMLElement).style.flex.split(' ')[0]).toBe('3');
    });
  });
});
