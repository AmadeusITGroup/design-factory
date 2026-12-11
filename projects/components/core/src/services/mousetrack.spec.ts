import { beforeEach, describe, expect, test } from 'vitest';
import { userEvent } from 'vitest/browser';
import { createHasMouseInside } from './mousetrack';

describe('createHasMouseInside', () => {
  let element: HTMLElement;
  let service: ReturnType<typeof createHasMouseInside>;
  let get: () => boolean;
  const cleanups: Array<() => void> = [];

  function createElement(top = 0) {
    const el = document.createElement('div');
    el.style.cssText = `position: absolute; top: ${top}px; left: 0; width: 100px; height: 100px;`;
    document.body.appendChild(el);
    cleanups.push(() => el.remove());
    return el;
  }

  function useDirectiveOn(el: HTMLElement) {
    const instance = service.directive(el);
    cleanups.push(() => instance?.destroy?.());
    return instance;
  }

  beforeEach(() => {
    service = createHasMouseInside();

    let value = false;
    const unsubscribe = service.hasMouseInside$.subscribe((v) => {
      value = v;
    });
    get = () => value;
    cleanups.push(unsubscribe);

    element = createElement();
    useDirectiveOn(element);

    return () => {
      while (cleanups.length) cleanups.pop()!();
    };
  });

  test('should return false initially', () => {
    expect(get()).toBe(false);
  });

  test('should return false when mouse leaves the element', async () => {
    await userEvent.hover(element);
    expect(get()).toBe(true);

    await userEvent.unhover(element);
    expect(get()).toBe(false);
  });

  test('should track multiple elements independently', async () => {
    const element2 = createElement(200);
    useDirectiveOn(element2);

    expect(get()).toBe(false);

    await userEvent.hover(element);
    expect(get()).toBe(true);

    // move to second element (leaves first, enters second)
    await userEvent.hover(element2);
    expect(get()).toBe(true);

    await userEvent.unhover(element2);
    expect(get()).toBe(false);
  });

  test('should handle directive applied and destroyed on multiple elements', async () => {
    const element2 = createElement(200);
    const instance2 = service.directive(element2);

    await userEvent.hover(element2);
    expect(get()).toBe(true);

    // Destroy directive on second element while mouse is inside
    instance2?.destroy?.();
    expect(get()).toBe(false);

    // First element should still be tracked
    await userEvent.hover(element);
    expect(get()).toBe(true);
  });
});
