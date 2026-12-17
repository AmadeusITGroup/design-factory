import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import { createTooltip } from './tooltip';

const DEBOUNCE_DELAY = 200;
const defaultPlacement = [
  'top',
  'top-start',
  'top-end',
  'bottom',
  'bottom-start',
  'bottom-end',
  'end',
  'end-end',
  'end-start',
  'start',
  'start-end',
  'start-start'
];

describe(`Tooltip`, () => {
  let testArea: HTMLElement;
  const cleanups: Array<() => void> = [];

  beforeEach(() => {
    vi.useFakeTimers();
    testArea = document.body.appendChild(document.createElement('div'));
  });

  afterEach(() => {
    while (cleanups.length) cleanups.pop()!();
    testArea.remove();
    vi.useRealTimers();
  });

  function prepareTooltip(config?: Parameters<typeof createTooltip>[0]) {
    testArea.innerHTML = `<button id="referenceElement" type="button">Reference</button>`;
    const referenceElement = document.getElementById('referenceElement') as HTMLButtonElement;
    const tooltip = createTooltip({
      ...config,
      props: {
        animated: false,
        ...config?.props
      }
    });
    const referenceDirective = tooltip.directives.referenceDirective(referenceElement);

    // Only attach the floating directive to a DOM element when the tooltip is not hidden.
    let floatingElement: HTMLElement | null = null;
    let floatingDirective: ReturnType<typeof tooltip.directives.floatingDirective> | undefined;
    const unsubscribeFloating = tooltip.stores.hidden$.subscribe((hidden) => {
      if (!hidden && !floatingElement) {
        floatingElement = testArea.appendChild(document.createElement('div'));
        floatingElement.innerText = 'Tooltip';
        floatingElement.id = 'floatingElement';
        floatingDirective = tooltip.directives.floatingDirective(floatingElement);
      } else if (hidden && floatingElement) {
        floatingDirective?.destroy?.();
        floatingDirective = undefined;
        floatingElement.remove();
        floatingElement = null;
      }
    });

    cleanups.push(() => {
      unsubscribeFloating();
      floatingDirective?.destroy?.();
      floatingElement?.remove();
      referenceDirective?.destroy?.();
    });

    return {
      tooltip,
      referenceElement,
      get floatingElement() {
        return floatingElement;
      }
    };
  }

  test('should create tooltip with a default state', () => {
    const tooltip = createTooltip();
    expect(tooltip.state$()).toEqual({
      animated: true,
      content: '',
      openDelay: DEBOUNCE_DELAY,
      closeDelay: DEBOUNCE_DELAY,
      disabled: false,
      placement: defaultPlacement,
      size: 'md',
      visible: false,
      hidden: true
    });
  });

  test('should update content and size when patched', () => {
    const tooltip = createTooltip();
    tooltip.patch({ content: 'Hello', size: 'lg' });
    expect(tooltip.stores.content$()).toBe('Hello');
    expect(tooltip.stores.size$()).toBe('lg');
  });

  test('should accept null content', () => {
    const tooltip = createTooltip();
    tooltip.patch({ content: null });
    expect(tooltip.stores.content$()).toBeNull();
  });

  test('should expand placement shortcuts', () => {
    const verticalPlacement = ['top', 'top-start', 'top-end', 'bottom', 'bottom-start', 'bottom-end'];
    const horizontalPlacement = ['end', 'end-end', 'end-start', 'start', 'start-end', 'start-start'];
    const tooltip = createTooltip();

    tooltip.patch({ placement: 'vertical' as any });
    expect(tooltip.stores.placement$()).toEqual(verticalPlacement);

    tooltip.patch({ placement: 'horizontal' as any });
    expect(tooltip.stores.placement$()).toEqual(horizontalPlacement);

    tooltip.patch({ placement: 'auto' as any });
    expect(tooltip.stores.placement$()).toEqual([...verticalPlacement, ...horizontalPlacement]);

    tooltip.patch({ placement: 'top horizontal' as any });
    expect(tooltip.stores.placement$()).toEqual(['top', ...horizontalPlacement]);
  });

  test('should ignore invalid size values', () => {
    const tooltip = createTooltip();
    tooltip.patch({ size: 'xl' as any });
    expect(tooltip.stores.size$()).toBe('md');
    tooltip.patch({ size: 'sm' });
    expect(tooltip.stores.size$()).toBe('sm');
  });

  test('keeps the tooltip open when the pointer reaches it before the close delay expires', () => {
    const host = prepareTooltip({ props: { content: 'Hi' } });
    host.referenceElement.dispatchEvent(new MouseEvent('mouseenter'));
    vi.advanceTimersByTime(DEBOUNCE_DELAY);
    host.referenceElement.dispatchEvent(new MouseEvent('mouseleave'));
    vi.advanceTimersByTime(DEBOUNCE_DELAY - 1);
    host.floatingElement!.dispatchEvent(new MouseEvent('mouseenter'));
    vi.advanceTimersByTime(1);
    expect(host.tooltip.stores.visible$()).toBe(true);
  });

  test('skips brief hovers and closes immediately when only opening is delayed', () => {
    const { tooltip, referenceElement } = prepareTooltip({ props: { content: 'Hi', openDelay: 100, closeDelay: 0 } });
    referenceElement.dispatchEvent(new MouseEvent('mouseenter'));
    vi.advanceTimersByTime(50);
    referenceElement.dispatchEvent(new MouseEvent('mouseleave'));
    vi.advanceTimersByTime(100);
    expect(tooltip.stores.visible$()).toBe(false);

    referenceElement.dispatchEvent(new MouseEvent('mouseenter'));
    vi.advanceTimersByTime(99);
    expect(tooltip.stores.visible$()).toBe(false);
    vi.advanceTimersByTime(1);
    expect(tooltip.stores.visible$()).toBe(true);
    referenceElement.dispatchEvent(new MouseEvent('mouseleave'));
    expect(tooltip.stores.visible$()).toBe(false);
  });

  test('can delay only pointer exit', () => {
    const { tooltip, referenceElement } = prepareTooltip({ props: { content: 'Hi', openDelay: 0, closeDelay: 75 } });
    referenceElement.dispatchEvent(new MouseEvent('mouseenter'));
    expect(tooltip.stores.visible$()).toBe(true);
    referenceElement.dispatchEvent(new MouseEvent('mouseleave'));
    vi.advanceTimersByTime(74);
    expect(tooltip.stores.visible$()).toBe(true);
    vi.advanceTimersByTime(1);
    expect(tooltip.stores.visible$()).toBe(false);
  });

  test('should show on mouse hover after the debounce and hide on unhover', async () => {
    const { tooltip, referenceElement } = prepareTooltip({ props: { content: 'Hi' } });

    expect(tooltip.stores.visible$()).toBe(false);
    expect(tooltip.stores.hidden$()).toBe(true);

    // Keep the events and clock advances synchronous so native hover events cannot interleave.
    referenceElement.dispatchEvent(new MouseEvent('mouseenter'));
    vi.advanceTimersByTime(DEBOUNCE_DELAY - 1);
    expect(tooltip.stores.visible$()).toBe(false);
    vi.advanceTimersByTime(1);
    expect(tooltip.stores.visible$()).toBe(true);
    expect(tooltip.stores.hidden$()).toBe(false);

    referenceElement.dispatchEvent(new MouseEvent('mouseleave'));
    vi.advanceTimersByTime(DEBOUNCE_DELAY - 1);
    expect(tooltip.stores.visible$()).toBe(true);
    vi.advanceTimersByTime(1);
    expect(tooltip.stores.visible$()).toBe(false);
    await vi.advanceTimersByTimeAsync(0);
    expect(tooltip.stores.hidden$()).toBe(true);
  });

  test.each([false, true])('should honor animated = %s on the first opening', async (animated) => {
    const style = document.head.appendChild(document.createElement('style'));
    style.textContent = `.df-fade.df-show { transition: opacity 10s; } .df-fade:not(.df-show) { opacity: 0; }`;
    cleanups.push(() => style.remove());
    const prepared = prepareTooltip({ props: { content: 'Test', animated } });

    await userEvent.hover(prepared.referenceElement);
    await vi.advanceTimersByTimeAsync(DEBOUNCE_DELAY);
    expect(prepared.tooltip.stores.visible$()).toBe(true);
    expect(prepared.floatingElement!.getAnimations().length > 0).toBe(animated);
  });

  test('should not show the tooltip when disabled', async () => {
    const { tooltip, referenceElement } = prepareTooltip({ props: { disabled: true } });

    await userEvent.hover(referenceElement);
    await vi.advanceTimersByTimeAsync(DEBOUNCE_DELAY * 2);
    expect(tooltip.stores.visible$()).toBe(false);
    expect(tooltip.stores.hidden$()).toBe(true);
  });

  test('should not show the tooltip when content is empty', async () => {
    const { tooltip, referenceElement } = prepareTooltip({ props: { content: '' } });

    await userEvent.hover(referenceElement);
    await vi.advanceTimersByTimeAsync(DEBOUNCE_DELAY * 2);
    expect(tooltip.stores.visible$()).toBe(false);
    expect(tooltip.stores.hidden$()).toBe(true);
  });

  test('should not show the tooltip when content is null', async () => {
    const { tooltip, referenceElement } = prepareTooltip({ props: { content: null } });

    await userEvent.hover(referenceElement);
    await vi.advanceTimersByTimeAsync(DEBOUNCE_DELAY * 2);
    expect(tooltip.stores.visible$()).toBe(false);
    expect(tooltip.stores.hidden$()).toBe(true);
  });

  test('should hide the tooltip as soon as content becomes empty while visible', async () => {
    const { tooltip, referenceElement } = prepareTooltip({ props: { content: 'Test' } });

    await userEvent.hover(referenceElement);
    await vi.advanceTimersByTimeAsync(DEBOUNCE_DELAY);
    expect(tooltip.stores.visible$()).toBe(true);

    tooltip.patch({ content: '' });
    expect(tooltip.stores.visible$()).toBe(false);
    await vi.advanceTimersByTimeAsync(0);
    expect(tooltip.stores.hidden$()).toBe(true);
  });

  test('should hide the tooltip as soon as it becomes disabled while visible', async () => {
    const { tooltip, referenceElement } = prepareTooltip({ props: { content: 'Test' } });

    await userEvent.hover(referenceElement);
    await vi.advanceTimersByTimeAsync(DEBOUNCE_DELAY);
    expect(tooltip.stores.visible$()).toBe(true);

    tooltip.patch({ disabled: true });
    expect(tooltip.stores.visible$()).toBe(false);
    await vi.advanceTimersByTimeAsync(0);
    expect(tooltip.stores.hidden$()).toBe(true);
  });

  test('should close on Escape key press', async () => {
    const { tooltip, referenceElement } = prepareTooltip({ props: { content: 'Test' } });

    await userEvent.hover(referenceElement);
    await vi.advanceTimersByTimeAsync(DEBOUNCE_DELAY);
    expect(tooltip.stores.visible$()).toBe(true);

    await userEvent.keyboard('{Escape}');
    expect(tooltip.stores.visible$()).toBe(false);
    await vi.advanceTimersByTimeAsync(0);
    expect(tooltip.stores.hidden$()).toBe(true);
  });

  test('Escape closes a visible tooltip without reaching a focused trigger handler', async () => {
    const { tooltip, referenceElement } = prepareTooltip({ props: { content: 'Test' } });
    const targetHandler = vi.fn((event: KeyboardEvent) => {
      event.preventDefault();
      event.stopPropagation();
    });
    referenceElement.addEventListener('keydown', targetHandler);
    await userEvent.hover(referenceElement);
    await vi.advanceTimersByTimeAsync(DEBOUNCE_DELAY);
    referenceElement.focus();
    expect(document.activeElement).toBe(referenceElement);
    expect(tooltip.stores.visible$()).toBe(true);

    const event = new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true });
    referenceElement.dispatchEvent(event);

    expect(tooltip.stores.visible$()).toBe(false);
    expect(targetHandler).not.toHaveBeenCalled();
    expect(event.defaultPrevented).toBe(true);
  });

  test('should set aria-describedby on reference and role="tooltip"/id on floating when visible', async () => {
    const prepared = prepareTooltip({ props: { content: 'Test' } });
    const { tooltip, referenceElement } = prepared;

    expect(prepared.floatingElement).toBeNull();
    expect(referenceElement.getAttribute('aria-describedby')).toBeNull();

    await userEvent.hover(referenceElement);
    await vi.advanceTimersByTimeAsync(DEBOUNCE_DELAY);
    expect(tooltip.stores.visible$()).toBe(true);
    const floatingElement = prepared.floatingElement!;
    expect(floatingElement).not.toBeNull();
    expect(floatingElement.getAttribute('role')).toBe('tooltip');
    const id = floatingElement.getAttribute('id');
    expect(id).toBeTruthy();
    expect(referenceElement.getAttribute('aria-describedby')).toBe(id);

    await userEvent.unhover(referenceElement);
    await vi.advanceTimersByTimeAsync(DEBOUNCE_DELAY);
    expect(tooltip.stores.hidden$()).toBe(true);
    expect(referenceElement.getAttribute('aria-describedby')).toBeNull();
    expect(prepared.floatingElement).toBeNull();
  });

  test('should apply user-select: none on the reference element unless disabled', () => {
    const { tooltip, referenceElement } = prepareTooltip();

    expect(referenceElement.style.userSelect).toBe('none');
    tooltip.patch({ disabled: true });
    expect(referenceElement.style.userSelect).toBe('');
    tooltip.patch({ disabled: false });
    expect(referenceElement.style.userSelect).toBe('none');
  });

  test('should open the tooltip on touch contextmenu and prevent default', async () => {
    const { tooltip, referenceElement } = prepareTooltip({ props: { content: 'Test' } });

    const event = new PointerEvent('contextmenu', {
      bubbles: true,
      cancelable: true,
      pointerType: 'touch'
    });
    referenceElement.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(referenceElement);
    await vi.advanceTimersByTimeAsync(DEBOUNCE_DELAY);
    expect(tooltip.stores.visible$()).toBe(true);

    referenceElement.blur();
    await vi.advanceTimersByTimeAsync(0);
    expect(tooltip.stores.visible$()).toBe(false);
  });

  test('should ignore contextmenu when not triggered by touch', async () => {
    const { tooltip, referenceElement } = prepareTooltip();

    const event = new PointerEvent('contextmenu', {
      bubbles: true,
      cancelable: true,
      pointerType: 'mouse'
    });
    referenceElement.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(false);
    await vi.advanceTimersByTimeAsync(DEBOUNCE_DELAY);
    expect(tooltip.stores.visible$()).toBe(false);
  });

  test('should reopen the tooltip via touch contextmenu when the reference already has visible focus', async () => {
    const { tooltip, referenceElement } = prepareTooltip({ props: { content: 'Test' } });

    await userEvent.tab();
    expect(document.activeElement).toBe(referenceElement);
    await vi.advanceTimersByTimeAsync(DEBOUNCE_DELAY);
    expect(tooltip.stores.visible$()).toBe(true);
    await userEvent.keyboard('{Escape}');
    expect(tooltip.stores.visible$()).toBe(false);

    // A touch contextmenu while focus is already visible must reopen the tooltip
    const event = new PointerEvent('contextmenu', {
      bubbles: true,
      cancelable: true,
      pointerType: 'touch'
    });
    referenceElement.dispatchEvent(event);
    expect(tooltip.stores.visible$()).toBe(true);
  });

  test('should ignore touch contextmenu when disabled', async () => {
    const { tooltip, referenceElement } = prepareTooltip({ props: { disabled: true } });

    const event = new PointerEvent('contextmenu', {
      bubbles: true,
      cancelable: true,
      pointerType: 'touch'
    });
    referenceElement.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(false);
    await vi.advanceTimersByTimeAsync(DEBOUNCE_DELAY);
    expect(tooltip.stores.visible$()).toBe(false);
  });

  test('should hide the tooltip when the reference element loses focus', async () => {
    const { tooltip, referenceElement } = prepareTooltip({ props: { content: 'Test' } });

    await userEvent.tab();
    expect(document.activeElement).toBe(referenceElement);
    await vi.advanceTimersByTimeAsync(DEBOUNCE_DELAY);
    expect(tooltip.stores.visible$()).toBe(true);

    await userEvent.tab();
    await vi.advanceTimersByTimeAsync(0);
    expect(tooltip.stores.visible$()).toBe(false);
  });

  test('should keep the tooltip visible when a mousedown happens inside the floating element while focused', async () => {
    const prepared = prepareTooltip({ props: { content: 'Test' } });
    const { tooltip, referenceElement } = prepared;

    await userEvent.tab();
    expect(document.activeElement).toBe(referenceElement);
    await vi.advanceTimersByTimeAsync(DEBOUNCE_DELAY);
    expect(tooltip.stores.visible$()).toBe(true);
    const floatingElement = prepared.floatingElement!;
    expect(floatingElement).not.toBeNull();

    // A mousedown inside the floating element must not cause the tooltip to hide on the
    // subsequent focus loss triggered by the mousedown, the user is probably trying to
    // select text in the tooltip
    await userEvent.hover(floatingElement);
    await vi.advanceTimersByTimeAsync(DEBOUNCE_DELAY);
    await userEvent.click(floatingElement);
    await vi.advanceTimersByTimeAsync(2 * DEBOUNCE_DELAY);
    expect(tooltip.stores.visible$()).toBe(true);

    await userEvent.unhover(floatingElement);
    await vi.advanceTimersByTimeAsync(DEBOUNCE_DELAY);
    expect(tooltip.stores.visible$()).toBe(false);
  });
});
