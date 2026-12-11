import { writable } from '@amadeus-it-group/tansu';
import { afterEach, describe, expect, test, vi } from 'vitest';
import type { EscapeStackEntry } from './escapeStack';
import { createEscapeStackDirective, createEscapeStackEntry } from './escapeStack';

describe('Escape stack', () => {
  const entries: EscapeStackEntry[] = [];
  const directives: { destroy?: () => void }[] = [];
  const createElement = (parent: Element = document.body) => {
    const element = document.createElement('div');
    parent.append(element);
    return element;
  };
  const createEntry = (onEscape: () => void, elements: readonly Element[]) => {
    const entry = createEscapeStackEntry(onEscape, () => elements);
    entries.push(entry);
    return entry;
  };
  const applyDirective = (directive: ReturnType<typeof createEscapeStackDirective>, element: Element) => {
    const instance = directive(element as HTMLElement);
    if (instance) {
      directives.push(instance);
    }
    return instance;
  };
  const destroyDirective = (instance: { destroy?: () => void } | void) => {
    instance?.destroy?.();
    if (instance) {
      const index = directives.indexOf(instance);
      if (index !== -1) {
        directives.splice(index, 1);
      }
    }
  };
  const dispatchEscape = (target: Element, isComposing = false) => {
    const event = new KeyboardEvent('keydown', {
      key: 'Escape',
      bubbles: true,
      cancelable: true,
      isComposing
    });
    target.dispatchEvent(event);
    return event;
  };

  afterEach(() => {
    for (const directive of directives.splice(0)) {
      directive.destroy?.();
    }
    for (const entry of entries.splice(0)) {
      entry.leave();
    }
    document.body.replaceChildren();
    vi.restoreAllMocks();
  });

  test.each(['preventDefault', 'stopPropagation'] as const)(
    'an outside target cannot keep the top overlay open with %s',
    (method) => {
      const overlay = createElement();
      const target = createElement();
      const onEscape = vi.fn();
      const targetHandler = vi.fn((event: KeyboardEvent) => {
        if (method === 'preventDefault') {
          event.preventDefault();
        } else {
          event.stopPropagation();
        }
      });
      createEntry(onEscape, [overlay]).enter();
      target.addEventListener('keydown', targetHandler);

      const event = dispatchEscape(target);

      expect(onEscape).toHaveBeenCalledOnce();
      expect(targetHandler).not.toHaveBeenCalled();
      expect(event.defaultPrevented).toBe(true);
    }
  );

  test('an inner handler runs first and can keep the overlay open', () => {
    const overlay = createElement();
    const target = createElement(overlay);
    const calls: string[] = [];
    createEntry(() => calls.push('overlay'), [overlay]).enter();
    target.addEventListener('keydown', (event) => {
      calls.push('inner');
      event.preventDefault();
    });

    const event = dispatchEscape(target);

    expect(calls).toEqual(['inner']);
    expect(event.defaultPrevented).toBe(true);
  });

  test('only the newest overlay handles Escape', () => {
    const firstElement = createElement();
    const firstEscape = vi.fn();
    const first = createEntry(firstEscape, [firstElement]);
    const secondEscape = vi.fn();
    const second = createEntry(secondEscape, [createElement()]);
    first.enter();
    second.enter();

    dispatchEscape(createElement());

    expect(firstEscape).not.toHaveBeenCalled();
    expect(secondEscape).toHaveBeenCalledOnce();

    second.leave();
    dispatchEscape(createElement(firstElement));
    expect(firstEscape).toHaveBeenCalledOnce();
  });

  test('re-entering an overlay keeps its original position', () => {
    const firstEscape = vi.fn();
    const first = createEntry(firstEscape, [createElement()]);
    const secondEscape = vi.fn();
    const second = createEntry(secondEscape, [createElement()]);
    first.enter();
    second.enter();
    first.enter();

    dispatchEscape(createElement());

    expect(firstEscape).not.toHaveBeenCalled();
    expect(secondEscape).toHaveBeenCalledOnce();
  });

  test('one directive applied to multiple nodes is one overlay entry', () => {
    const active$ = writable(true);
    const onEscape = vi.fn();
    const directive = createEscapeStackDirective(active$, onEscape);
    const first = createElement();
    const firstInstance = applyDirective(directive, first);
    const otherEscape = vi.fn();
    createEntry(otherEscape, [createElement()]).enter();
    const second = createElement();
    applyDirective(directive, second);

    dispatchEscape(second);
    expect(otherEscape).toHaveBeenCalledOnce();
    expect(onEscape).not.toHaveBeenCalled();

    entries.at(-1)?.leave();
    dispatchEscape(second);
    expect(onEscape).toHaveBeenCalledOnce();
    destroyDirective(firstInstance);
  });

  test('destroying one directive node removes only that node from its region', () => {
    const active$ = writable(true);
    const onEscape = vi.fn();
    const directive = createEscapeStackDirective(active$, onEscape, { region: true });
    const first = createElement();
    const firstInstance = applyDirective(directive, first);
    const second = createElement();
    applyDirective(directive, second);

    destroyDirective(firstInstance);
    expect(dispatchEscape(first).defaultPrevented).toBe(false);
    expect(onEscape).not.toHaveBeenCalled();
    expect(dispatchEscape(second).defaultPrevented).toBe(true);
    expect(onEscape).toHaveBeenCalledOnce();
  });

  test('a directive follows its active signal', () => {
    const active$ = writable(false);
    const onEscape = vi.fn();
    const element = createElement();
    const instance = applyDirective(createEscapeStackDirective(active$, onEscape), element);

    expect(dispatchEscape(element).defaultPrevented).toBe(false);
    active$.set(true);
    expect(dispatchEscape(element).defaultPrevented).toBe(true);
    expect(onEscape).toHaveBeenCalledOnce();

    active$.set(false);
    expect(dispatchEscape(element).defaultPrevented).toBe(false);
    expect(onEscape).toHaveBeenCalledOnce();
    destroyDirective(instance);
  });

  test('a region handles Escape only when the target is inside it', () => {
    const region = createElement();
    const target = createElement(region);
    const onEscape = vi.fn();
    const directive = createEscapeStackDirective(writable(true), onEscape, { region: true });
    applyDirective(directive, region);

    expect(dispatchEscape(createElement()).defaultPrevented).toBe(false);
    expect(onEscape).not.toHaveBeenCalled();
    expect(dispatchEscape(target).defaultPrevented).toBe(true);
    expect(onEscape).toHaveBeenCalledOnce();
  });

  test('the innermost region handles Escape first', () => {
    const outer = createElement();
    const inner = createElement(outer);
    const target = createElement(inner);
    const outerEscape = vi.fn();
    const innerEscape = vi.fn();
    applyDirective(createEscapeStackDirective(writable(true), outerEscape, { region: true }), outer);
    applyDirective(createEscapeStackDirective(writable(true), innerEscape, { region: true }), inner);

    dispatchEscape(target);

    expect(innerEscape).toHaveBeenCalledOnce();
    expect(outerEscape).not.toHaveBeenCalled();
  });

  test('a region inside the top overlay handles Escape before the overlay', () => {
    const overlay = createElement();
    const region = createElement(overlay);
    const target = createElement(region);
    const overlayEscape = vi.fn();
    const regionEscape = vi.fn();
    createEntry(overlayEscape, [overlay]).enter();
    applyDirective(createEscapeStackDirective(writable(true), regionEscape, { region: true }), region);

    dispatchEscape(target);

    expect(regionEscape).toHaveBeenCalledOnce();
    expect(overlayEscape).not.toHaveBeenCalled();
  });

  test('an overlay inside a region handles Escape before the region', () => {
    const region = createElement();
    const overlay = createElement(region);
    const target = createElement(overlay);
    const regionEscape = vi.fn();
    const overlayEscape = vi.fn();
    applyDirective(createEscapeStackDirective(writable(true), regionEscape, { region: true }), region);
    createEntry(overlayEscape, [overlay]).enter();

    dispatchEscape(target);

    expect(overlayEscape).toHaveBeenCalledOnce();
    expect(regionEscape).not.toHaveBeenCalled();
  });

  test('a region outside the top overlay never handles Escape', () => {
    const region = createElement();
    const target = createElement(region);
    const overlayEscape = vi.fn();
    const regionEscape = vi.fn();
    applyDirective(createEscapeStackDirective(writable(true), regionEscape, { region: true }), region);
    createEntry(overlayEscape, [createElement()]).enter();

    dispatchEscape(target);

    expect(overlayEscape).toHaveBeenCalledOnce();
    expect(regionEscape).not.toHaveBeenCalled();
  });

  test.each([true, false])('ignores composing Escape in both dispatch steps (inside: %s)', (inside) => {
    const overlay = createElement();
    const target = inside ? createElement(overlay) : createElement();
    const onEscape = vi.fn();
    const targetHandler = vi.fn();
    createEntry(onEscape, [overlay]).enter();
    target.addEventListener('keydown', targetHandler);

    const event = dispatchEscape(target, true);

    expect(onEscape).not.toHaveBeenCalled();
    expect(targetHandler).toHaveBeenCalledOnce();
    expect(event.defaultPrevented).toBe(false);
  });

  test('keeps both window listeners until the last overlay or region leaves', () => {
    const addEventListener = vi.spyOn(window, 'addEventListener');
    const removeEventListener = vi.spyOn(window, 'removeEventListener');
    const overlay = createEntry(vi.fn(), [createElement()]);
    const regionDirective = createEscapeStackDirective(writable(true), vi.fn(), { region: true });
    const regionInstance = applyDirective(regionDirective, createElement());

    overlay.enter();
    overlay.leave();
    expect(removeEventListener).not.toHaveBeenCalled();
    destroyDirective(regionInstance);

    expect(addEventListener).toHaveBeenCalledTimes(2);
    expect(addEventListener).toHaveBeenCalledWith('keydown', expect.any(Function), true);
    expect(addEventListener).toHaveBeenCalledWith('keydown', expect.any(Function), undefined);
    expect(removeEventListener).toHaveBeenCalledTimes(2);
    expect(removeEventListener).toHaveBeenCalledWith('keydown', expect.any(Function), true);
    expect(removeEventListener).toHaveBeenCalledWith('keydown', expect.any(Function), undefined);
  });
});
