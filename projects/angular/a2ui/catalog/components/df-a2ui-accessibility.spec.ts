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

// @accessibility and weight must land on the rendered DF element, not on the display: contents host.
describe('DF renderers: @accessibility and weight on the DF element', () => {
  async function render(root: Record<string, unknown>, accessibility: unknown = { label: 'Custom label' }) {
    TestBed.configureTestingModule({ providers: [provideDfA2UI()] });
    TestBed.inject(A2uiRendererService).processMessages([
      { version: '1.0', createSurface: { surfaceId: 'a11y', catalogId: CATALOG_ID } },
      {
        version: '1.0',
        updateComponents: {
          surfaceId: 'a11y',
          components: [
            { id: 'root', '@accessibility': accessibility, weight: 2, ...root },
            { component: 'Divider', id: 'body' }
          ]
        }
      }
    ] as never);
    const fixture = TestBed.createComponent(SurfaceComponent);
    fixture.componentRef.setInput('surfaceId', 'a11y');
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  }

  const cases = [
    ['Card', 'df-card', 'group', { component: 'Card', child: 'body' }],
    ['Alert', 'df-alert', 'group', { component: 'Alert', title: 'Title' }],
    ['Accordion', 'df-accordion', 'group', { component: 'Accordion', items: [{ id: 'i', title: 'T', child: 'body' }] }],
    ['Divider', 'df-separator', 'separator', { component: 'Divider' }]
  ] as const;

  it.each(cases)(
    '%s: a named %s carries role %s, flex and aria-label, and the wrapper none',
    async (_n, selector, role, root) => {
      const dom = await render(root);
      const element = dom.querySelector(selector) as HTMLElement;

      // Accessible name: aria-label on an element whose role allows naming.
      expect(dom.querySelector(`[role="${role}"][aria-label="Custom label"]`)).toBe(element);
      expect(element.style.flex).toContain('2');
      // The display: contents universal wrapper must not be a labelled group.
      for (const wrapper of Array.from(dom.querySelectorAll('*')).filter((e) => e.localName.startsWith('a2ui-ng-'))) {
        expect(wrapper.hasAttribute('role')).toBe(false);
        expect(wrapper.hasAttribute('aria-label')).toBe(false);
      }
    }
  );

  it.each(cases)('%s: without a label, %s gets no extra group role', async (_n, selector, _role, root) => {
    const element = (await render(root, {})).querySelector(selector) as HTMLElement;

    expect(element.getAttribute('role') === 'group').toBe(false);
    expect(element.hasAttribute('aria-label')).toBe(false);
  });
});
