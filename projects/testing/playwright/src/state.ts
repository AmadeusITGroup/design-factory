import type { Locator, Page } from '@playwright/test';

export type State = 'hover' | 'active' | 'focus' | 'focus:hover' | 'focus:active';

export type StateOptions = {
  /** Custom focus routine; defaults to focusing the target, then Shift+Tab → Tab. */
  focusTarget?: (target: Locator) => Promise<void>;
};

/** Converts a state to a file-name friendly string, e.g. `focus:hover` → `focus-hover`. */
export function stateSuffix(state: State): string {
  return state.replaceAll(':', '-');
}

export class StateController {
  constructor(private readonly page: Page) {}

  async enter(target: Locator, state: State, options?: StateOptions): Promise<void> {
    const needsHover = state.includes('hover') || state === 'active';
    const needsFocus = state.includes('focus');
    const needsActive = state === 'active';
    const needsKeyboardActive = state === 'focus:active';

    if (needsFocus) {
      if (options?.focusTarget) {
        await options.focusTarget(target);
      } else {
        await this.focusTarget(target);
      }
    }

    if (needsHover || needsActive) {
      await this.moveMouseToTarget(target);
    }

    if (!needsHover && !needsActive) {
      await this.moveMouseAway();
    }

    if (needsActive) {
      await this.page.mouse.down();
    }

    if (needsKeyboardActive) {
      await this.page.keyboard.down('Space');
    }
  }

  async exit(state: State): Promise<void> {
    if (state === 'focus:active') {
      await this.page.keyboard.up('Space');
      await this.moveMouseAway();
    } else if (state === 'active') {
      await this.suppressNextClick();
      await this.page.mouse.up();
      await this.moveMouseAway();
    } else {
      await this.moveMouseAway();
    }

    await this.page.evaluate(() => {
      (document.activeElement as HTMLElement | null)?.blur?.();
    });
  }

  /** Runs the callback with the state applied; the state is always exited, even if the callback throws. */
  async withState<T>(target: Locator, state: State, callback: () => Promise<T>, options?: StateOptions): Promise<T> {
    try {
      await this.enter(target, state, options);
      return await callback();
    } finally {
      await this.exit(state);
    }
  }

  /** Runs the callback once per state, sequentially and in the given order. */
  async forEachState(
    target: Locator,
    states: State[],
    callback: (state: State) => Promise<void>,
    options?: StateOptions
  ): Promise<void> {
    for (const state of states) {
      await this.withState(target, state, () => callback(state), options);
    }
  }

  private async focusTarget(target: Locator): Promise<void> {
    await target.focus();
    await this.page.keyboard.press('Shift+Tab');
    await this.page.keyboard.press('Tab');
  }

  private async moveMouseToTarget(target: Locator): Promise<void> {
    await target.hover();
  }

  private async suppressNextClick(): Promise<void> {
    await this.page.evaluate(() => {
      const cleanup = () => {
        document.removeEventListener('click', suppressClick, true);
        document.removeEventListener('mouseup', cleanupAfterMouseUp, true);
      };
      const cleanupAfterMouseUp = () => {
        window.setTimeout(cleanup, 0);
      };
      const suppressClick = (event: MouseEvent) => {
        event.preventDefault();
        event.stopImmediatePropagation();
        cleanup();
      };

      document.addEventListener('click', suppressClick, { capture: true, once: true });
      document.addEventListener('mouseup', cleanupAfterMouseUp, { capture: true, once: true });
    });
  }

  private async moveMouseAway(): Promise<void> {
    const viewportSize = this.page.viewportSize();
    await this.page.mouse.move((viewportSize?.width ?? 1) - 1, (viewportSize?.height ?? 1) - 1);
  }
}
