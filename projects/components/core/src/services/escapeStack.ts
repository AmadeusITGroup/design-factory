import type { ReadableSignal } from '@amadeus-it-group/tansu';
import { BROWSER } from 'esm-env';
import type { Directive } from '../types';
import { addEvent } from '../utils/internal/dom';

/**
 * Register page content as an unordered region instead of an ordered overlay.
 * @since 22.1
 */
export interface EscapeStackOptions {
  /** Register a region instead of an overlay: page content that handles Escape only when the event target is inside it. Regions are not ordered by opening. */
  region?: boolean;
}

/**
 * Controls an overlay's presence in the shared Escape stack.
 * @since 22.1
 */
export interface EscapeStackEntry {
  enter(): void;
  leave(): void;
}

interface StackEntry {
  onEscape: () => void;
  getElements: () => readonly Element[];
}

const overlays: StackEntry[] = [];
const regions = new Set<StackEntry>();
let removeCaptureListener: (() => void) | undefined;
let removeBubbleListener: (() => void) | undefined;

const hasEntries = () => overlays.length > 0 || regions.size > 0;

const onKeydownCapture = (event: KeyboardEvent) => {
  if (event.key !== 'Escape' || event.isComposing || event.defaultPrevented) {
    return;
  }

  const topOverlay = overlays.at(-1);
  const elements = topOverlay?.getElements() ?? [];
  if (topOverlay && !event.composedPath().some((target) => elements.includes(target as Element))) {
    topOverlay.onEscape();
    event.preventDefault();
    event.stopPropagation();
  }
};

const onKeydownBubble = (event: KeyboardEvent) => {
  if (event.key !== 'Escape' || event.isComposing || event.defaultPrevented) {
    return;
  }

  const topOverlay = overlays.at(-1);
  const entriesByElement = new Map<Element, StackEntry>();
  for (const element of topOverlay?.getElements() ?? []) {
    entriesByElement.set(element, topOverlay!);
  }
  for (const region of regions) {
    for (const element of region.getElements()) {
      if (!entriesByElement.has(element)) {
        entriesByElement.set(element, region);
      }
    }
  }

  for (const target of event.composedPath()) {
    const entry = entriesByElement.get(target as Element);
    if (entry) {
      entry.onEscape();
      event.preventDefault();
      return;
    }
  }
};

const updateListeners = () => {
  if (!BROWSER) {
    return;
  }

  if (hasEntries() && !removeCaptureListener) {
    removeCaptureListener = addEvent(window, 'keydown', onKeydownCapture, true);
    removeBubbleListener = addEvent(window, 'keydown', onKeydownBubble);
  } else if (!hasEntries() && removeCaptureListener) {
    removeCaptureListener();
    removeBubbleListener?.();
    removeCaptureListener = undefined;
    removeBubbleListener = undefined;
  }
};

const createEntry = (entry: StackEntry, isRegion: boolean): EscapeStackEntry => {
  let entered = false;

  return {
    enter() {
      if (!BROWSER || entered) {
        return;
      }
      entered = true;
      if (isRegion) {
        regions.add(entry);
      } else {
        overlays.push(entry);
      }
      updateListeners();
    },
    leave() {
      if (!entered) {
        return;
      }
      entered = false;
      if (isRegion) {
        regions.delete(entry);
      } else {
        const index = overlays.indexOf(entry);
        if (index !== -1) {
          overlays.splice(index, 1);
        }
      }
      updateListeners();
    }
  };
};

/**
 * Creates an ordered Escape-stack entry for an overlay. An existing entry keeps its position when re-entered.
 *
 * Escape outside the top overlay is handled during window capture and stopped before reaching the target. If it starts
 * inside, window bubble dispatches to the closest top-overlay or region element after inner handlers have had a chance
 * to call `preventDefault()`. The bubble listener is on `window` so legacy ng-bootstrap's `ngbAutoClose` on `document`
 * runs first.
 *
 * Limitations: a handler between the winner and `window` can cancel step 2. Legacy ng-bootstrap's `ngbAutoClose` on
 * `document` ignores `defaultPrevented`: a legacy popup containing DF overlay content closes with it, while a legacy
 * popup rendered in `body` from a DF overlay can miss Escape consumed at capture; a legacy modal above a DF modal or
 * drawer can leave the DF overlay closing first. Escape in another document does not reach this window, and overlays
 * rendered into another document still share this stack. Each loaded copy of `@design-factory/core` has its own stack,
 * so ordering across copies is not guaranteed.
 *
 * @param onEscape - Callback invoked when this is the winning overlay.
 * @param getElements - Elements that handle Escape for this overlay.
 * @returns An entry that can be activated and deactivated.
 * @since 22.1
 */
export const createEscapeStackEntry = (onEscape: () => void, getElements: () => readonly Element[]): EscapeStackEntry =>
  createEntry({ onEscape, getElements }, false);

/**
 * Creates a directive that registers its applied nodes while `active$` is true.
 *
 * Escape outside the top overlay is handled during window capture. Otherwise, window bubble dispatches to the closest
 * top-overlay or region element unless an inner handler called `preventDefault()`. The bubble listener is on `window`
 * so legacy ng-bootstrap's `ngbAutoClose` on `document` runs first. See `createEscapeStackEntry` for limitations.
 *
 * @param active$ - Signal that controls whether these nodes are registered.
 * @param onEscape - Callback invoked when one of these nodes wins dispatch.
 * @param options - Configures these nodes as an unordered region that does not move to the top when activated.
 * @returns A directive that registers all nodes it is applied to as one entry.
 * @since 22.1
 */
export const createEscapeStackDirective = (
  active$: ReadableSignal<boolean>,
  onEscape: () => void,
  options?: EscapeStackOptions
): Directive => {
  const elements = new Set<Element>();
  const entry = createEntry({ onEscape, getElements: () => [...elements] }, options?.region ?? false);

  return (node) => {
    elements.add(node as unknown as Element);
    const unsubscribe = active$.subscribe((active) => {
      if (active && elements.size > 0) {
        entry.enter();
      } else {
        entry.leave();
      }
    });

    return {
      destroy() {
        unsubscribe();
        elements.delete(node as unknown as Element);
        if (elements.size === 0) {
          entry.leave();
        }
      }
    };
  };
};
