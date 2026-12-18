import { describe, expect, it, vi } from 'vitest';
import { createSelect } from './select';

describe('select overlay', () => {
  it('guards opening while disabled or readonly and emits only transitions', () => {
    const onOpenedChange = vi.fn();
    const select = createSelect({ props: { onOpenedChange } });
    select.api.open();
    select.api.open();
    expect(select.state$().opened).toBe(true);
    expect(onOpenedChange).toHaveBeenCalledExactlyOnceWith(true);
    select.api.close();
    select.patch({ disabled: true });
    select.api.open();
    expect(select.state$().opened).toBe(false);
    select.patch({ disabled: false, readonly: true });
    select.api.open();
    expect(select.state$().opened).toBe(false);
  });

  it('sizes the popup from its anchor and resets readiness when unmounted', async () => {
    const select = createSelect();
    const host = document.body.appendChild(document.createElement('div'));
    const anchor = host.appendChild(document.createElement('button'));
    Object.assign(anchor.style, { position: 'fixed', top: '8px', left: '8px', width: '200px', height: '30px' });
    const popup = document.body.appendChild(document.createElement('div'));
    Object.assign(popup.style, { height: '1000px', overflow: 'auto' });
    const anchorDirective = select.directives.anchorDirective(anchor);
    const popupDirective = select.directives.popupDirective(popup);
    const unsubscribe = select.state$.subscribe(() => {});
    try {
      await vi.waitUntil(() => select.state$().positioned);
      expect(popup.getBoundingClientRect().width).toBe(200);
      expect(popup.getBoundingClientRect().height).toBeLessThanOrEqual(320);
      anchor.style.width = '250px';
      await vi.waitUntil(() => popup.getBoundingClientRect().width === 250);
      const content = popup.appendChild(document.createElement('div'));
      content.style.width = '300px';
      anchor.style.width = '240px';
      await vi.waitUntil(() => popup.getBoundingClientRect().width === 240);
      select.patch({ popupWidth: 'content' });
      anchor.style.width = '250px';
      await vi.waitUntil(() => popup.getBoundingClientRect().width === 300);
      content.style.width = '5000px';
      await vi.waitUntil(() => popup.getBoundingClientRect().width === window.innerWidth - 16);
      content.style.width = '100px';
      await vi.waitUntil(() => popup.getBoundingClientRect().width === 250);
      popupDirective?.destroy?.();
      await vi.waitUntil(() => !select.state$().positioned);
    } finally {
      anchorDirective?.destroy?.();
      unsubscribe();
      host.remove();
      popup.remove();
    }
  });

  it('keeps an inline popup inside the scroll container when the anchor scrolls out', async () => {
    const select = createSelect();
    const scroller = document.body.appendChild(document.createElement('div'));
    Object.assign(scroller.style, {
      position: 'fixed',
      top: '100px',
      left: '20px',
      width: '200px',
      height: '220px',
      overflow: 'auto'
    });
    const host = scroller.appendChild(document.createElement('div'));
    Object.assign(host.style, { position: 'relative', height: '400px', paddingTop: '20px' });
    const anchor = host.appendChild(document.createElement('button'));
    Object.assign(anchor.style, { display: 'block', width: '100px', height: '30px' });
    const popup = host.appendChild(document.createElement('div'));
    popup.style.height = '100px';
    const anchorDirective = select.directives.anchorDirective(anchor);
    const popupDirective = select.directives.popupDirective(popup);
    try {
      await vi.waitUntil(() => document.elementFromPoint(60, 170) === popup);
      scroller.scrollTop = 70;
      await vi.waitUntil(() => popup.getBoundingClientRect().top < 95);
      expect(document.elementFromPoint(60, 95)).not.toBe(popup);
      expect(document.elementFromPoint(60, 110)).toBe(popup);
    } finally {
      popupDirective?.destroy?.();
      anchorDirective?.destroy?.();
      scroller.remove();
    }
  });

  it('dismisses outside pointers and Escape and removes listeners on destruction', () => {
    const select = createSelect();
    const host = document.body.appendChild(document.createElement('div'));
    const anchor = host.appendChild(document.createElement('button'));
    const popup = document.body.appendChild(document.createElement('div'));
    const anchorDirective = select.directives.anchorDirective(anchor);
    const popupDirective = select.directives.popupDirective(popup);
    try {
      select.api.open();
      popup.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
      expect(select.state$().opened).toBe(true);
      anchor.focus();
      anchor.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      expect(select.state$().opened).toBe(false);
      expect(document.activeElement).toBe(anchor);
      select.api.open();
      document.body.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
      expect(select.state$().opened).toBe(false);
      popupDirective?.destroy?.();
      select.api.open();
      document.body.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
      expect(select.state$().opened).toBe(true);
    } finally {
      anchorDirective?.destroy?.();
      host.remove();
      popup.remove();
    }
  });
});
