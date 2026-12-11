import { isPlatformServer } from '@angular/common';
import { afterRenderEffect, ElementRef, inject, linkedSignal, PLATFORM_ID, Signal, untracked } from '@angular/core';
import { DfTab } from './tab';

const LEAVING_CLASS = 'df-tabset-leaving';

/**
 * Coordinates fade-out by keeping the outgoing panel displayed until its CSS transition finishes.
 * It then switches the displayed tab so the outgoing content can be hidden or destroyed according to `keepContent`.
 * The incoming panel fades in through CSS `@starting-style` when it becomes visible; no JavaScript wait is needed.
 * Call in the component's injection context.
 *
 * @internal
 */
export function useTabSetTransition(options: {
  selected: Signal<DfTab | undefined>;
  panels: Signal<readonly ElementRef<HTMLElement>[]>;
  animated: Signal<boolean>;
}): Signal<DfTab | undefined> {
  // SSR has no render callbacks to finish transitions, so displayed content follows selection directly.
  if (isPlatformServer(inject(PLATFORM_ID))) {
    return options.selected;
  }

  const displayedTab = linkedSignal<DfTab | undefined, DfTab | undefined>({
    source: options.selected,
    computation: (selected, previous) => previous?.value ?? selected
  });

  afterRenderEffect((onCleanup) => {
    const selected = options.selected();
    if (!options.animated()) {
      displayedTab.set(selected);
      return;
    }

    const panels = options.panels();
    const displayed = untracked(displayedTab);
    if (displayed === selected) {
      return;
    }

    const panel = panels.find((element) => element.nativeElement.id === displayed?.panelId())?.nativeElement;
    if (!panel) {
      displayedTab.set(selected);
      return;
    }

    let cancelled = false;
    onCleanup(() => {
      cancelled = true;
      panel.classList.remove(LEAVING_CLASS);
    });
    const finish = () => {
      if (!cancelled) {
        panel.classList.remove(LEAVING_CLASS);
        displayedTab.set(selected);
      }
    };

    panel.classList.add(LEAVING_CLASS);
    const animations = panel.getAnimations();
    if (animations.length) {
      void Promise.allSettled(animations.map((animation) => animation.finished)).then(finish);
    } else {
      finish();
    }
  });

  return displayedTab.asReadonly();
}
