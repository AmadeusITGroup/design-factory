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
    TestBed.resetTestingModule();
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

  it('Tag: the @accessibility label or else the text names the df-tag, followed by the removal hint', async () => {
    const tag = { component: 'Tag', text: 'Business' };

    const labelled = (await render(tag)).querySelector('df-tag') as HTMLElement;
    expect(labelled.getAttribute('role')).toBe('group');
    expect(labelled.getAttribute('aria-label')).toBe('Custom label. Press Delete to remove');
    expect(labelled.style.flex).toBe('');
    expect((labelled.parentElement as HTMLElement).style.flex).toContain('2');

    const unlabelled = (await render(tag, {})).querySelector('df-tag') as HTMLElement;
    expect(unlabelled.getAttribute('aria-label')).toBe('Business. Press Delete to remove');
  });

  it('Tag: the @accessibility description lands on the df-tag', async () => {
    const tag = (
      await render({ component: 'Tag', text: 'Business' }, { description: 'Custom description' })
    ).querySelector('df-tag') as HTMLElement;

    expect(tag.getAttribute('aria-description')).toBe('Custom description');
  });

  it('Tag: exposes a close control, the removal shortcuts and a tab stop', async () => {
    const tag = (await render({ component: 'Tag', text: 'Business' })).querySelector('df-tag') as HTMLElement;

    expect(tag.querySelector('.df-tag-close')).not.toBeNull();
    expect(tag.getAttribute('tabindex')).toBe('0');
    expect(tag.getAttribute('aria-keyshortcuts')).toBe('Delete Backspace');
  });

  it('Toggle: the @accessibility description describes the switch input', async () => {
    const toggle = { component: 'Toggle', value: false, label: 'Notifications' };

    const dom = await render(toggle, { description: 'Sends a daily digest' });
    const input = dom.querySelector('input[role="switch"]') as HTMLInputElement;
    const describedBy = input.getAttribute('aria-describedby')!.split(' ');
    const texts = describedBy.map((id) => dom.querySelector(`[id="${id}"]`)?.textContent?.trim());
    expect(texts).toContain('Sends a daily digest');

    const without = (await render(toggle, {})).querySelector('input[role="switch"]') as HTMLInputElement;
    expect(without.getAttribute('aria-describedby')!.split(' ')).toHaveLength(1);
  });

  it('Toggle: the switch is named by the @accessibility label, else by the description label, and the wrapper carries the flex', async () => {
    const toggle = { component: 'Toggle', value: false, label: 'Notifications' };

    const labelled = await render(toggle);
    expect((labelled.querySelector('.df-a2ui-toggle') as HTMLElement).style.flex).toContain('2');
    expect((labelled.querySelector('df-toggle') as HTMLElement).style.flex).toBe('');
    expect(labelled.querySelector('input[role="switch"]')?.getAttribute('aria-label')).toBe('Custom label');

    const unlabelled = await render(toggle, {});
    const input = unlabelled.querySelector('input[role="switch"]') as HTMLInputElement;
    expect(input.hasAttribute('aria-label')).toBe(false);
    expect(unlabelled.querySelector(`[id="${input.getAttribute('aria-labelledby')}"]`)?.textContent?.trim()).toBe(
      'Notifications'
    );
  });
});
