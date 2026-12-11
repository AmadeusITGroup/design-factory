import { afterRenderEffect, computed, DestroyRef, inject, Signal, signal } from '@angular/core';

/**
 * Shared by local `DfTabSet` and routed `DfTabSetNav` for roving tab stops and focus-only navigation.
 * Left/Right move focus among enabled tabs, wrapping and respecting RTL; Home/End focus the first/last enabled tab.
 * Leaving the list restores its tab stop to the selected tab, or the first enabled tab.
 * Removing the focused item moves focus to the next enabled item, or the previous one.
 * Selection and activation remain with the owning component.
 *
 * @internal
 */
export function useTabSetFocus<T>(options: {
  items: Signal<readonly T[]>;
  selected: Signal<T | undefined>;
  disabled: (item: T) => boolean;
  element: (item: T) => HTMLElement | undefined;
}) {
  const focused = signal<T | undefined>(undefined);
  const destroyRef = inject(DestroyRef);
  let focusedItem: T | undefined;
  let focusOrder: readonly T[] = [];
  let focusLeftTabs = false;
  const tabStop = computed(() => {
    const items = options.items();
    const preferred = focused() ?? options.selected();
    return preferred !== undefined && items.includes(preferred) && !options.disabled(preferred)
      ? preferred
      : items.find((item) => !options.disabled(item));
  });

  afterRenderEffect(() => {
    const items = options.items();
    // Check again when focus changes, even if the tabs stay the same.
    focused();
    const removed = focusedItem;
    // No tab was focused, so there is nothing to restore.
    if (removed === undefined) {
      return;
    }
    // The tab is still here. If focus left the list, stop watching it.
    if (items.includes(removed)) {
      if (focusLeftTabs) {
        focusedItem = undefined;
        focusOrder = [];
        focusLeftTabs = false;
      }
      return;
    }
    focusedItem = undefined;
    focusLeftTabs = false;
    const previousItems = focusOrder;
    focusOrder = [];
    // The tabset is gone or something else has focus; do not pull focus away.
    if (destroyRef.destroyed || document.activeElement !== document.body) {
      return;
    }

    // We do not know where this tab was, so we cannot pick a neighbor.
    const index = previousItems.indexOf(removed);
    if (index < 0) {
      return;
    }
    const stillEnabled = (item: T) => items.includes(item) && !options.disabled(item);
    const tabToFocus =
      previousItems.slice(index + 1).find(stillEnabled) ?? previousItems.slice(0, index).reverse().find(stillEnabled);
    if (tabToFocus !== undefined) {
      options.element(tabToFocus)?.focus();
    }
  });

  return {
    tabIndex: (item: T) => (item === tabStop() ? 0 : -1),
    onFocus: (item: T) => {
      // Remember this tab's place so we can find its neighbors if it disappears.
      focusLeftTabs = false;
      focusedItem = item;
      focusOrder = options.items();
      focused.set(item);
    },
    onFocusOut: (event: FocusEvent) => {
      if (!(event.currentTarget as HTMLElement).contains(event.relatedTarget as Node | null)) {
        // Re-enter at the selected tab, even if arrows last focused another tab.
        focused.set(undefined);
        if (event.relatedTarget && event.relatedTarget !== document.body) {
          focusedItem = undefined;
          focusOrder = [];
        } else {
          focusLeftTabs = true;
        }
      }
    },
    onKeyDown: (event: KeyboardEvent, current: T) => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) {
        return;
      }

      const items = options.items().filter((item) => !options.disabled(item));
      let index = items.indexOf(current);
      if (index < 0) {
        return;
      }
      if (event.key === 'Home') {
        index = 0;
      } else if (event.key === 'End') {
        index = items.length - 1;
      } else {
        const rtl = getComputedStyle(event.currentTarget as HTMLElement).direction === 'rtl';
        const forward = (event.key === 'ArrowRight') !== rtl;
        index = (index + (forward ? 1 : -1) + items.length) % items.length;
      }
      event.preventDefault();
      options.element(items[index])?.focus();
    }
  };
}
