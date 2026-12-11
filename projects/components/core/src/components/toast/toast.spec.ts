import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import type { WidgetState } from '../../types';
import { promiseWithResolve } from '../../utils/internal/promise';
import type { ToastWidget } from './toast';
import { createToast, getToastDefaultConfig } from './toast';
import { assign } from '../../utils/internal/assign';

describe(`Toast`, () => {
  let toast: ToastWidget;
  let state: WidgetState<ToastWidget>;
  const cleanups: Array<() => void> = [];

  beforeEach(() => {
    vi.useFakeTimers();
    toast = createToast();
    toast.state$.subscribe((newState) => {
      state = newState;
    });
  });

  afterEach(() => {
    while (cleanups.length) cleanups.pop()!();
    vi.useRealTimers();
  });

  function mountToast(props?: NonNullable<Parameters<typeof createToast>[0]>['props']) {
    const mountedToast = createToast({
      props: {
        animated: false,
        ...props
      }
    });
    const element = document.body.appendChild(document.createElement('div'));
    // A toast with content sits under the browser's initial pointer position and gets a real, never-released pointerenter.
    element.style.pointerEvents = 'none';
    const transition = mountedToast.directives.transitionDirective(element);
    const autoHide = mountedToast.directives.autoHideDirective(element);
    const body = mountedToast.directives.bodyDirective(element);

    cleanups.push(() => {
      body?.destroy?.();
      autoHide?.destroy?.();
      transition?.destroy?.();
      element.remove();
    });

    return { element, toast: mountedToast };
  }

  test(`should create toast with a default state`, () => {
    expect(state).toEqual({
      className: '',
      visible: true,
      hidden: false,
      ariaCloseButtonLabel: 'Close',
      animated: true,
      delay: 5000,
      autoHide: false,
      type: 'info',
      ariaLive: 'polite',
      role: 'status'
    });
  });

  test('should return the default config without dismissible', () => {
    const config = getToastDefaultConfig();
    expect(config).not.toHaveProperty('dismissible');
    expect(config).toMatchObject({ autoHide: false, delay: 5000, type: 'info', ariaLive: undefined });
    expect(config.transition).toBeTypeOf('function');
  });

  test.each([
    { type: 'success', ariaLive: undefined, expected: { ariaLive: 'polite', role: 'status' } },
    { type: 'danger', ariaLive: undefined, expected: { ariaLive: 'assertive', role: 'alert' } },
    { type: 'success', ariaLive: 'assertive', expected: { ariaLive: 'assertive', role: 'alert' } },
    { type: 'danger', ariaLive: 'polite', expected: { ariaLive: 'polite', role: 'status' } }
  ] as const)(
    'should derive ariaLive and role for type $type with ariaLive $ariaLive',
    ({ type, ariaLive, expected }) => {
      const { toast: derivedToast } = mountToast({ type, ariaLive });
      expect(derivedToast.state$()).toMatchObject(expected);
    }
  );

  test(`should close on method call`, () => {
    const expectedState = state;
    expect(expectedState.visible).toBe(true);
    void toast.api.close();
    expect(state).toEqual(
      assign(expectedState, {
        visible: false,
        hidden: true
      })
    );
  });

  test(`should open on method call`, () => {
    toast.patch({ visible: false });
    const expectedState = state;
    expect(expectedState.visible).toBe(false);
    void toast.api.open();
    expect(state).toEqual(
      assign(expectedState, {
        visible: true,
        hidden: false
      })
    );
  });

  test('should emit events on change of the visibility', async () => {
    let onShownCounter = 0;
    let onHiddenCounter = 0;
    let onVisibleChangeCounter = 0;
    let promiseOnShown = promiseWithResolve();
    let promiseOnHidden = promiseWithResolve();
    const element = document.createElement('div');
    element.innerHTML = '<div>body</div>';
    const toastEvents = createToast({
      props: {
        animated: false,
        onShown() {
          promiseOnShown.resolve();
          onShownCounter++;
          promiseOnShown = promiseWithResolve();
        },
        onHidden() {
          promiseOnHidden.resolve();
          onHiddenCounter++;
          promiseOnHidden = promiseWithResolve();
        },
        onVisibleChange() {
          onVisibleChangeCounter++;
        }
      }
    });
    toastEvents.directives.transitionDirective(element);

    void toastEvents.api.close();
    await promiseOnHidden.promise;
    expect(onVisibleChangeCounter).toBe(1);
    expect(onShownCounter).toBe(0);
    expect(onHiddenCounter).toBe(1);

    void toastEvents.api.open();
    await promiseOnShown.promise;
    expect(onVisibleChangeCounter).toBe(2);
    expect(onShownCounter).toBe(1);
    expect(onHiddenCounter).toBe(1);
  });

  test('should not own an auto-hide timer when autoHideDirective is not attached', async () => {
    const managedToast = createToast({ props: { animated: false, autoHide: true, delay: 100 } });
    const element = document.body.appendChild(document.createElement('div'));
    const transition = managedToast.directives.transitionDirective(element);

    cleanups.push(() => {
      transition?.destroy?.();
      element.remove();
    });

    await vi.advanceTimersByTimeAsync(100);
    expect(managedToast.state$().visible).toBe(true);
  });

  test('should not autoclose by default', async () => {
    const { toast: mountedToast } = mountToast();

    await vi.advanceTimersByTimeAsync(5000);
    expect(mountedToast.state$().visible).toBe(true);
  });

  test(`should autoclose after the configured delay`, async () => {
    const { toast: mountedToast } = mountToast({ autoHide: true, delay: 100 });

    await vi.advanceTimersByTimeAsync(99);
    expect(mountedToast.state$().visible).toBe(true);

    await vi.advanceTimersByTimeAsync(1);
    expect(mountedToast.state$().visible).toBe(false);
  });

  test('should pause for every active pause reason before resuming auto-hide', async () => {
    const { element, toast: mountedToast } = mountToast({ autoHide: true, delay: 100 });

    await vi.advanceTimersByTimeAsync(40);
    element.dispatchEvent(new Event('pointerenter'));
    element.dispatchEvent(new Event('focusin'));
    element.dispatchEvent(new Event('pointerleave'));

    await vi.advanceTimersByTimeAsync(100);
    expect(mountedToast.state$().visible).toBe(true);

    element.dispatchEvent(new Event('focusout'));
    await vi.advanceTimersByTimeAsync(59);
    expect(mountedToast.state$().visible).toBe(true);

    await vi.advanceTimersByTimeAsync(1);
    expect(mountedToast.state$().visible).toBe(false);
  });

  test('should stay paused while focus moves between elements inside the toast', async () => {
    const { element, toast: mountedToast } = mountToast({ autoHide: true, delay: 100 });
    const firstButton = element.appendChild(document.createElement('button'));
    const secondButton = element.appendChild(document.createElement('button'));
    const outsideButton = document.body.appendChild(document.createElement('button'));
    cleanups.push(() => outsideButton.remove());

    await vi.advanceTimersByTimeAsync(40);
    firstButton.dispatchEvent(new FocusEvent('focusin', { bubbles: true, relatedTarget: null }));
    // Focus moves first -> second, still inside the toast: focusout then focusin in the same task.
    firstButton.dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: secondButton }));
    secondButton.dispatchEvent(new FocusEvent('focusin', { bubbles: true, relatedTarget: firstButton }));
    await vi.advanceTimersByTimeAsync(100);
    expect(mountedToast.state$().visible).toBe(true);

    // Focus leaves the toast entirely for an element outside it.
    secondButton.dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: outsideButton }));
    await vi.advanceTimersByTimeAsync(59);
    expect(mountedToast.state$().visible).toBe(true);

    await vi.advanceTimersByTimeAsync(1);
    expect(mountedToast.state$().visible).toBe(false);
  });

  test('should resume when focus leaves the toast for no element', async () => {
    const { element, toast: mountedToast } = mountToast({ autoHide: true, delay: 100 });
    const button = element.appendChild(document.createElement('button'));

    element.dispatchEvent(new FocusEvent('focusin', { relatedTarget: null }));
    await vi.advanceTimersByTimeAsync(100);
    expect(mountedToast.state$().visible).toBe(true);

    // e.g. switching to another window: focusout fires with no relatedTarget.
    button.dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: null }));
    await vi.advanceTimersByTimeAsync(100);
    expect(mountedToast.state$().visible).toBe(false);
  });

  test('should reset the auto-hide delay when reopened', async () => {
    const { toast: mountedToast } = mountToast({ autoHide: true, delay: 100 });

    await vi.advanceTimersByTimeAsync(30);
    await mountedToast.api.close(false);
    await vi.advanceTimersByTimeAsync(50);
    await mountedToast.api.open(false);

    await vi.advanceTimersByTimeAsync(99);
    expect(mountedToast.state$().visible).toBe(true);

    await vi.advanceTimersByTimeAsync(1);
    expect(mountedToast.state$().visible).toBe(false);
  });

  test('should clear the auto-hide timer when unmounted', async () => {
    const { toast: mountedToast } = mountToast({ autoHide: true, delay: 100 });

    cleanups.pop()!();
    await vi.advanceTimersByTimeAsync(100);

    expect(mountedToast.state$().visible).toBe(true);
  });

  test('should not stay paused after closing while hovered and focused', async () => {
    const { element, toast: mountedToast } = mountToast({ autoHide: true, delay: 100 });

    // e.g. clicking the close button: the pointer is over the toast and the button has focus.
    // The element can be removed before pointerleave/focusout are dispatched.
    element.dispatchEvent(new Event('pointerenter'));
    element.dispatchEvent(new Event('focusin'));
    await mountedToast.api.close(false);
    await mountedToast.api.open(false);

    await vi.advanceTimersByTimeAsync(99);
    expect(mountedToast.state$().visible).toBe(true);

    await vi.advanceTimersByTimeAsync(1);
    expect(mountedToast.state$().visible).toBe(false);
  });

  test('should start a fresh timer when the auto-hide directive is attached again', async () => {
    const { element, toast: mountedToast } = mountToast({ autoHide: true, delay: 100 });

    element.dispatchEvent(new Event('pointerenter'));
    cleanups.pop()!();

    const newElement = document.body.appendChild(document.createElement('div'));
    const autoHide = mountedToast.directives.autoHideDirective(newElement);
    const body = mountedToast.directives.bodyDirective(newElement);
    cleanups.push(() => {
      body?.destroy?.();
      autoHide?.destroy?.();
      newElement.remove();
    });

    await vi.advanceTimersByTimeAsync(99);
    expect(mountedToast.state$().visible).toBe(true);

    await vi.advanceTimersByTimeAsync(1);
    expect(mountedToast.state$().visible).toBe(false);
  });
});
