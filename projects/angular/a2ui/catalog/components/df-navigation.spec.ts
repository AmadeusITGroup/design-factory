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

// Tabs and Modal on a real 1.0 surface: Child references are resolved, and weight and
// @accessibility land on the DF element.
describe('DF navigation renderers on a 1.0 surface', () => {
  async function render(components: Record<string, unknown>[]) {
    TestBed.configureTestingModule({ providers: [provideDfA2UI()] });
    TestBed.inject(A2uiRendererService).processMessages([
      { version: '1.0', createSurface: { surfaceId: 'nav', catalogId: CATALOG_ID } },
      { version: '1.0', updateComponents: { surfaceId: 'nav', components } }
    ] as never);
    const fixture = TestBed.createComponent(SurfaceComponent);
    fixture.componentRef.setInput('surfaceId', 'nav');
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('Tabs: renders the child of the active tab; aria-label and flex sit on df-tabset', async () => {
    const dom = await render([
      {
        component: 'Tabs',
        id: 'root',
        tabs: [
          { title: 'First', child: 'first_body' },
          { title: 'Second', child: 'second_body' }
        ],
        weight: 2,
        '@accessibility': { label: 'Sections' }
      },
      { component: 'Text', id: 'first_body', text: 'First content' },
      { component: 'Text', id: 'second_body', text: 'Second content' }
    ]);

    expect(dom.textContent).toContain('First content');
    const tabset = dom.querySelector('df-tabset') as HTMLElement;
    expect(tabset.getAttribute('aria-label')).toBe('Sections');
    expect(tabset.getAttribute('role')).toBe('group');
    expect(tabset.style.flex).toContain('2');
  });

  it('Tabs: adds no role when there is no @accessibility label', async () => {
    const dom = await render([
      { component: 'Tabs', id: 'root', tabs: [{ title: 'First', child: 'first_body' }] },
      { component: 'Text', id: 'first_body', text: 'First content' }
    ]);

    expect(dom.querySelector('df-tabset')!.hasAttribute('role')).toBe(false);
  });

  it('Tabs: the @accessibility description lands on df-tabset with role group, and only the active panel is rendered', async () => {
    const dom = await render([
      {
        component: 'Tabs',
        id: 'root',
        tabs: [
          { title: 'First', child: 'first_body' },
          { title: 'Second', child: 'second_body' }
        ],
        '@accessibility': { description: 'Trip sections' }
      },
      { component: 'Text', id: 'first_body', text: 'First content' },
      { component: 'Text', id: 'second_body', text: 'Second content' }
    ]);

    const tabset = dom.querySelector('df-tabset') as HTMLElement;
    expect(tabset.getAttribute('aria-description')).toBe('Trip sections');
    expect(tabset.getAttribute('role')).toBe('group');
    expect(dom.textContent).not.toContain('Second content');
  });

  const modalComponents = (modal: Record<string, unknown>) => [
    { component: 'Modal', id: 'root', trigger: 'open_button', content: 'body', title: 'Details', ...modal },
    { component: 'Button', id: 'open_button', child: 'open_label', action: { event: { name: 'noop' } } },
    { component: 'Text', id: 'open_label', text: 'Open' },
    { component: 'Text', id: 'body', text: 'Modal body' }
  ];

  it('Modal: the dialog is named by its title; the @accessibility label does not land on the trigger', async () => {
    const dom = await render(modalComponents({ title: 'Details', '@accessibility': { label: 'Booking dialog' } }));

    const dialog = dom.querySelector('dialog')!;
    (dom.querySelector('.df-a2ui-modal-trigger button') as HTMLElement).click();
    expect(dialog.getAttribute('aria-labelledby')).toBeTruthy();
    expect(dialog.querySelector(`[id="${dialog.getAttribute('aria-labelledby')}"]`)?.textContent).toContain('Details');
    expect(dom.querySelector('.df-a2ui-modal-trigger')!.hasAttribute('aria-label')).toBe(false);
    expect(dom.querySelector('.df-a2ui-modal-trigger button')!.hasAttribute('aria-label')).toBe(false);
  });

  it('Modal: the @accessibility label and description are set on the dialog', async () => {
    const dom = await render(
      modalComponents({
        title: 'Details',
        '@accessibility': { label: 'Booking dialog', description: 'Fare conditions' }
      })
    );

    const dialog = dom.querySelector('dialog')!;
    expect(dialog.getAttribute('aria-label')).toBe('Booking dialog');
    expect(dialog.getAttribute('aria-description')).toBe('Fare conditions');
    expect(dom.querySelector('.df-a2ui-modal-trigger')!.hasAttribute('aria-label')).toBe(false);
    expect(dom.querySelector('df-modal')!.getAttribute('role')).toBe('group');
  });

  it('Modal: renders a Button trigger and carries the weight on the trigger wrapper', async () => {
    const dom = await render([
      { component: 'Modal', id: 'root', trigger: 'open_button', content: 'body', title: 'Details', weight: 2 },
      { component: 'Button', id: 'open_button', child: 'open_label', action: { event: { name: 'noop' } } },
      { component: 'Text', id: 'open_label', text: 'Open' },
      { component: 'Text', id: 'body', text: 'Modal body' }
    ]);

    const trigger = dom.querySelector('.df-a2ui-modal-trigger') as HTMLElement;
    expect(trigger.textContent).toContain('Open');
    expect(trigger.style.flex).toContain('2');
    // A Button trigger is already keyboard-operable, so the wrapper adds no role.
    expect(trigger.getAttribute('role')).toBeNull();
  });
});
