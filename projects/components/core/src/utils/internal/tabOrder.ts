import { addEvent } from './dom';
import {
  findNextTabbableElement,
  findNextTabbableElementOutside,
  findPreviousTabbableElement,
  findPreviousTabbableElementOutside
} from './isFocusable';

/**
 * While active, makes Tab and Shift+Tab from outside behave as if `content` was placed right after `anchor`.
 * @returns a function removing the listener
 */
export const addAnchoredTabOrder = ({
  isActive,
  anchor,
  content,
  focusLast
}: {
  isActive: () => boolean;
  anchor: () => HTMLElement | null | undefined;
  content: () => HTMLElement | null | undefined;
  focusLast: () => boolean;
}): (() => void) =>
  addEvent(document.documentElement, 'keydown', (event) => {
    if (
      !isActive() ||
      event.key !== 'Tab' ||
      event.defaultPrevented ||
      event.ctrlKey ||
      event.altKey ||
      event.metaKey
    ) {
      return;
    }

    const active = document.activeElement;
    const anchorElement = anchor();
    const contentElement = content();
    if (
      !(active instanceof HTMLElement) ||
      !anchorElement ||
      !contentElement ||
      (active === anchorElement && !event.shiftKey) ||
      contentElement.contains(active)
    ) {
      return;
    }

    const target = event.shiftKey
      ? findPreviousTabbableElementOutside(active, contentElement)
      : findNextTabbableElementOutside(active, contentElement);

    if (event.shiftKey && target === anchorElement) {
      if (focusLast()) {
        event.preventDefault();
      }
    } else {
      const nativeTarget = event.shiftKey ? findPreviousTabbableElement(active) : findNextTabbableElement(active);
      if (nativeTarget && contentElement.contains(nativeTarget) && target) {
        event.preventDefault();
        target.focus();
      }
    }
  });
