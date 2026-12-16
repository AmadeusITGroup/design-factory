import { beforeAll, describe, expect, it, vi } from 'vitest';
import { getTestBed, TestBed } from '@angular/core/testing';
import { BrowserTestingModule, platformBrowserTesting } from '@angular/platform-browser/testing';
import { getDebugNode, signal } from '@angular/core';
import { By } from '@angular/platform-browser';
import { DfTooltip } from '@design-factory/angular/tooltip';
import { A2uiRendererService, A2UI_RENDERER_CONFIG, SurfaceComponent, type BoundProperty } from '@a2ui/angular';
import { provideDfA2UI } from '../../provide-df-a2ui';
import { DfTagComponent } from './df-tag.component';

const TESTBED_INIT_SYMBOL = Symbol.for('@angular/cli/testbed-setup');
beforeAll(() => {
  if (!(globalThis as Record<symbol, unknown>)[TESTBED_INIT_SYMBOL]) {
    getTestBed().initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  }
});

function boundProperty<T>(value: T, onUpdate: (v: T) => void = () => {}): BoundProperty<T> {
  return { value: signal(value), raw: value, onUpdate };
}

function createTag(props: Record<string, unknown>) {
  TestBed.configureTestingModule({
    providers: [A2uiRendererService, { provide: A2UI_RENDERER_CONFIG, useValue: { catalogs: [] } }]
  });
  const fixture = TestBed.createComponent(DfTagComponent);
  fixture.componentRef.setInput('surfaceId', 'surf1');
  fixture.componentRef.setInput('componentId', 'tag1');
  fixture.componentRef.setInput('props', props);
  return fixture;
}

async function renderTag(props: Record<string, unknown>) {
  const fixture = createTag(props);
  await fixture.whenStable();
  return fixture;
}

describe('DfTagComponent', () => {
  it('renders a df-tag with the text and the text as its accessible name', async () => {
    const fixture = await renderTag({
      text: boundProperty('Business'),
      type: boundProperty('success'),
      appearance: boundProperty('outline'),
      size: boundProperty('lg')
    });

    const tag = fixture.debugElement.query(By.css('df-tag'));
    expect(tag).toBeTruthy();
    expect(fixture.nativeElement.textContent).toContain('Business');
    expect(tag.nativeElement.getAttribute('aria-label')).toBe('Business. Press Delete to remove');
    expect(fixture.componentInstance.type()).toBe('success');
    expect(fixture.componentInstance.appearance()).toBe('outline');
    expect(fixture.componentInstance.size()).toBe('lg');
  });

  it('disables the df-tag and puts weight on a wrapper div as its flex', async () => {
    const fixture = await renderTag({
      text: boundProperty('Business'),
      disabled: boundProperty(true),
      weight: boundProperty(3)
    });

    const tag = fixture.debugElement.query(By.css('df-tag')).nativeElement as HTMLElement;
    expect(tag.getAttribute('aria-disabled')).toBe('true');
    expect(tag.style.flex).toBe('');
    expect((tag.parentElement as HTMLElement).style.flex.split(' ')[0]).toBe('3');
  });

  it('defaults to an info / soft / md tag and clamps unknown enums', () => {
    const fixture = createTag({
      text: boundProperty('Label'),
      type: boundProperty('bogus'),
      // 'sm' is not a valid tag size (tags only support md/lg); it must clamp to md.
      size: boundProperty('sm')
    });

    expect(fixture.componentInstance.type()).toBe('info');
    expect(fixture.componentInstance.appearance()).toBe('soft');
    expect(fixture.componentInstance.size()).toBe('md');
    expect(fixture.componentInstance.disabled()).toBe(false);
  });

  describe('Close behaviour on a real surface', () => {
    const CATALOG_ID = 'https://design-factory.amadeus.net/a2ui/catalogs/df/1.0/catalog.json';

    // The binder resolves `action` to an async closure, so these go through processMessages
    // rather than a hand-made boundProperty.
    async function render(props: Record<string, unknown> = {}) {
      const actionHandler = vi.fn();
      TestBed.resetTestingModule();
      TestBed.configureTestingModule({ providers: [provideDfA2UI({ actionHandler })] });
      TestBed.inject(A2uiRendererService).processMessages([
        { version: '1.0', createSurface: { surfaceId: 's', catalogId: CATALOG_ID } },
        {
          version: '1.0',
          updateComponents: {
            surfaceId: 's',
            components: [{ component: 'Tag', id: 'root', text: 'Business', ...props }]
          }
        }
      ] as never);
      const fixture = TestBed.createComponent(SurfaceComponent);
      fixture.componentRef.setInput('surfaceId', 's');
      await fixture.whenStable();
      const root = fixture.nativeElement as HTMLElement;
      return { fixture, root, actionHandler, tag: () => root.querySelector<HTMLElement>('df-tag') };
    }

    it('renders a close control', async () => {
      const { tag } = await render();

      expect(tag()!.querySelector('.df-tag-close')).toBeTruthy();
    });

    it('fires the action with its closed context when the close control is clicked, then hides the tag', async () => {
      const { fixture, tag, actionHandler } = await render({ action: { event: { name: 'tagClosed' } } });

      (tag()!.querySelector('.df-tag-close') as HTMLElement).click();
      await fixture.whenStable();

      expect(actionHandler).toHaveBeenCalledTimes(1);
      expect(actionHandler.mock.calls[0][0]).toMatchObject({ name: 'tagClosed', context: { closed: true } });
      expect(tag()).toBeNull();
    });

    it('fires the action when Delete is pressed on the focused tag', async () => {
      const { fixture, tag, actionHandler } = await render({ action: { event: { name: 'tagClosed' } } });

      tag()!.dispatchEvent(new KeyboardEvent('keydown', { key: 'Delete', bubbles: true, cancelable: true }));
      await fixture.whenStable();

      expect(actionHandler).toHaveBeenCalledTimes(1);
      expect(tag()).toBeNull();
    });

    it('hides the tag on close even without an action', async () => {
      const { fixture, tag, actionHandler } = await render();

      (tag()!.querySelector('.df-tag-close') as HTMLElement).click();
      await fixture.whenStable();

      expect(actionHandler).not.toHaveBeenCalled();
      expect(tag()).toBeNull();
    });

    it('moves the focus to the next focusable element when the tag is closed, else to the previous one', async () => {
      const { fixture, root, tag } = await render();
      const before = document.createElement('button');
      const after = document.createElement('button');
      root.before(before);
      root.after(after);

      tag()!.focus();
      (tag()!.querySelector('.df-tag-close') as HTMLElement).click();
      await fixture.whenStable();
      expect(tag()).toBeNull();
      expect(document.activeElement).toBe(after);

      after.remove();
      before.remove();
    });

    it('moves the focus to the previous focusable element when no element follows the closed tag', async () => {
      const { fixture, root, tag } = await render();
      const before = document.createElement('button');
      root.before(before);

      (tag()!.querySelector('.df-tag-close') as HTMLElement).click();
      await fixture.whenStable();
      expect(document.activeElement).toBe(before);

      before.remove();
    });

    it('does not fire the action nor hide a disabled tag', async () => {
      const { fixture, tag, actionHandler } = await render({
        disabled: true,
        action: { event: { name: 'tagClosed' } }
      });

      (tag()!.querySelector('.df-tag-close') as HTMLElement).click();
      tag()!.dispatchEvent(new KeyboardEvent('keydown', { key: 'Delete', bubbles: true, cancelable: true }));
      await fixture.whenStable();

      expect(actionHandler).not.toHaveBeenCalled();
      expect(tag()).toBeTruthy();
    });
  });

  describe('Actionable mode and truncation', () => {
    const CATALOG_ID = 'https://design-factory.amadeus.net/a2ui/catalogs/df/1.0/catalog.json';

    async function render(props: Record<string, unknown> = {}) {
      const actionHandler = vi.fn();
      TestBed.resetTestingModule();
      TestBed.configureTestingModule({ providers: [provideDfA2UI({ actionHandler })] });
      TestBed.inject(A2uiRendererService).processMessages([
        { version: '1.0', createSurface: { surfaceId: 's', catalogId: CATALOG_ID } },
        {
          version: '1.0',
          updateComponents: {
            surfaceId: 's',
            components: [{ component: 'Tag', id: 'root', text: 'Business', ...props }]
          }
        }
      ] as never);
      const fixture = TestBed.createComponent(SurfaceComponent);
      fixture.componentRef.setInput('surfaceId', 's');
      await fixture.whenStable();
      const root = fixture.nativeElement as HTMLElement;
      return { fixture, root, actionHandler };
    }

    it('renders a df-tag-button without a close control when the mode is actionable', async () => {
      const { root } = await render({ mode: 'actionable', action: { event: { name: 'picked' } } });

      const button = root.querySelector('df-tag-button') as HTMLElement;
      expect(button.getAttribute('aria-label')).toBe('Business. Press Enter to select');
      expect(root.querySelector('df-tag')).toBeNull();
      expect(root.querySelector('.df-tag-close')).toBeNull();
    });

    it('fires the action when an actionable tag is clicked, and keeps the tag', async () => {
      const { fixture, root, actionHandler } = await render({
        mode: 'actionable',
        action: { event: { name: 'picked' } }
      });

      (root.querySelector('.df-tag-action') as HTMLElement).click();
      await fixture.whenStable();

      expect(actionHandler).toHaveBeenCalledTimes(1);
      expect(actionHandler.mock.calls[0][0]).toMatchObject({ name: 'picked' });
      expect(root.querySelector('df-tag-button')).toBeTruthy();
    });

    it('does not fire the action of a disabled actionable tag', async () => {
      const { fixture, root, actionHandler } = await render({
        mode: 'actionable',
        disabled: true,
        action: { event: { name: 'picked' } }
      });

      (root.querySelector('.df-tag-action') as HTMLElement).click();
      await fixture.whenStable();

      expect(actionHandler).not.toHaveBeenCalled();
    });

    it('warns in dev mode when an actionable tag has no action', async () => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
      await render({ mode: 'actionable' });
      expect(warn).toHaveBeenCalledWith(expect.stringContaining('use a Badge'));
      warn.mockClear();

      await render({ mode: 'actionable', action: { event: { name: 'picked' } } });
      await render();
      expect(warn).not.toHaveBeenCalled();
      warn.mockRestore();
    });

    it('keeps a text of 30 characters whole', async () => {
      const text = 'x'.repeat(30);
      const { root } = await render({ text });

      const tag = root.querySelector('df-tag') as HTMLElement;
      expect(tag.textContent).toContain(text);
      expect(tag.textContent).not.toContain('…');
    });

    it('cuts a closable tag over 30 characters, keeps the full text in the tooltip and the name', async () => {
      const text = 'a'.repeat(31);
      const { root } = await render({ text });

      const tag = root.querySelector('df-tag') as HTMLElement;
      expect(tag.textContent.trim()).toBe(`${'a'.repeat(30)}…`);
      expect(tag.getAttribute('aria-label')).toBe(`${text}. Press Delete to remove`);
      const tooltip = getDebugNode(tag)!.injector.get(DfTooltip);
      expect(tooltip.content()).toBe(text);
      expect(tooltip.disabled()).toBe(false);
    });

    it('cuts an actionable tag over 30 characters the same way and disables the tooltip when it fits', async () => {
      const long = await render({ mode: 'actionable', text: 'b'.repeat(40), action: { event: { name: 'p' } } });
      const longButton = long.root.querySelector('df-tag-button') as HTMLElement;
      expect(longButton.textContent.trim()).toBe(`${'b'.repeat(30)}…`);
      expect(getDebugNode(longButton)!.injector.get(DfTooltip).disabled()).toBe(false);

      const short = await render({ mode: 'actionable', action: { event: { name: 'p' } } });
      const shortButton = short.root.querySelector('df-tag-button') as HTMLElement;
      expect(getDebugNode(shortButton)!.injector.get(DfTooltip).disabled()).toBe(true);
    });
  });
});
