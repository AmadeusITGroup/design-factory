import type { ReadableSignal } from '@amadeus-it-group/tansu';
import { computed, writable } from '@amadeus-it-group/tansu';
import type { Directive } from '../types';
import { browserDirective, registrationArray } from '../utils/directive';

const evtMouseEnter = 'mouseenter';
const evtMouseLeave = 'mouseleave';

/**
 * Represents a mouse tracking service that monitors whether the mouse is inside
 * one or more DOM elements.
 */
export interface HasMouseInside {
  /**
   * A directive to apply to DOM elements that should be tracked.
   * When applied to an element, it listens for `mouseenter` and `mouseleave` events
   * and updates the internal tracking state accordingly.
   * The directive can be applied to multiple elements simultaneously.
   */
  directive: Directive;
  /**
   * A readable signal that emits `true` when the mouse is inside any of the tracked elements,
   * and `false` otherwise.
   */
  hasMouseInside$: ReadableSignal<boolean>;
}

/**
 * Creates a mouse tracking service that monitors whether the mouse is inside
 * one or more DOM elements.
 *
 * @remarks
 * The returned {@link HasMouseInside.directive | directive} can be applied to multiple DOM elements.
 * The {@link HasMouseInside.hasMouseInside$ | hasMouseInside$} signal aggregates the mouse state
 * across all registered elements and returns `true` if the mouse is inside any of them.
 *
 * In a non-browser environment (SSR), the directive is a no-op and the signal always returns `false`.
 *
 * @returns A {@link HasMouseInside} object containing the directive and the reactive signal.
 */
export function createHasMouseInside(): HasMouseInside {
  const mouseInsideSignals$ = registrationArray<ReadableSignal<boolean>>();

  const directive = browserDirective((element) => {
    const mouseInside$ = writable(false);

    const unregister = mouseInsideSignals$.register(mouseInside$);

    function onMouseEnter() {
      mouseInside$.set(true);
    }
    function onMouseLeave() {
      mouseInside$.set(false);
    }

    element.addEventListener(evtMouseEnter, onMouseEnter);
    element.addEventListener(evtMouseLeave, onMouseLeave);

    return {
      destroy() {
        element.removeEventListener(evtMouseEnter, onMouseEnter);
        element.removeEventListener(evtMouseLeave, onMouseLeave);
        unregister();
      }
    };
  });

  const hasMouseInside$ = computed(() => {
    for (const mouseInside$ of mouseInsideSignals$()) {
      if (mouseInside$()) {
        return true;
      }
    }
    return false;
  });

  return {
    directive,
    hasMouseInside$
  };
}
