import type { Locator, Page } from '@playwright/test';
import { DfToastPO } from '@design-factory/page-objects';
import { expect } from '@playwright/test';
import { test } from '../../test';

// The auto toast hides after 3000ms by default; see the /toast/interactions route.
const DELAY = 3000;
// Enough fake time for the fade transition (and its fallback timer) to finish.
const FADE = 500;
// While time is frozen, Angular re-renders only once fake time moves on, so read the DOM after this.
const RENDER = 50;
// Margin on each side of a deadline: open SLACK before it, closing started SLACK after it. It covers
// the render that shows the change and the render after a click that (re)starts a timer.
const SLACK = 10;

type ToastId = 'auto' | 'persistent';

/** The shared toast page object, scoped to one toast of the route, plus that toast's event log. */
class InteractionToastPO extends DfToastPO {
  readonly #id: ToastId;

  constructor(page: Page, id: ToastId) {
    super(page.locator(`[test-id="${id}-toast"]`));
    this.#id = id;
  }

  get events(): Locator {
    return this._page.locator(`[test-id="${this.#id}-events"] li`);
  }
}

const toast = (page: Page, id: ToastId) => new InteractionToastPO(page, id);

/** Locators for the page controls and readouts of the /toast/interactions route. */
const controls = (page: Page) => ({
  before: page.locator('[test-id="before"]'),
  after: page.locator('[test-id="after"]'),
  autoOpen: page.locator('[test-id="auto-open"]'),
  autoVisible: page.locator('[test-id="auto-visible"]'),
  autoToggleAutoHide: page.locator('[test-id="auto-toggle-autohide"]'),
  autoDelay1000: page.locator('[test-id="auto-delay-1000"]'),
  autoVisibleFlag: page.locator('[test-id="auto-visible-flag"]'),
  persistentOpen: page.locator('[test-id="persistent-open"]'),
  persistentClose: page.locator('[test-id="persistent-close"]'),
  persistentActions: page.locator('[test-id="persistent-actions"]')
});

/**
 * Opens the route with fake timers, then freezes time, so it only moves with `page.clock.runFor`.
 * The page loads with time running, because the fixture waits for Angular to be stable, which needs
 * timers. No auto-hide timer runs yet (the auto toast starts with `autoHide` off), so the load time
 * does not matter. 60s is only a fixed point that is always later than the load.
 */
const openFrozen = async (page: Page) => {
  await page.clock.install({ time: 0 });
  await page.goto('/toast/interactions');
  await expect(toast(page, 'auto').events).toHaveText(['shown']);
  await expect(toast(page, 'persistent').events).toHaveText(['shown']);
  await page.clock.pauseAt(60_000);
};

/** Turns on auto-hide for the auto toast, which starts its timer on the next render. Uses RENDER of the delay. */
const startAutoHide = async (page: Page) => {
  await controls(page).autoToggleAutoHide.click();
  await page.clock.runFor(RENDER);
};

test.describe('toast interactions @non-legacy', () => {
  test.describe('emissions', () => {
    test('emits shown once on first render and nothing else', async ({ page }) => {
      await openFrozen(page);
      await page.clock.runFor(FADE);

      await expect(toast(page, 'auto').events).toHaveText(['shown']);
      await expect(toast(page, 'persistent').events).toHaveText(['shown']);
    });

    test('close button emits visibleChange, then closed after the fade', async ({ page }) => {
      await openFrozen(page);
      const persistent = toast(page, 'persistent');

      await persistent.closeButton.click();
      await page.clock.runFor(FADE);

      await expect(persistent.locatorRoot).toBeHidden();
      await expect(persistent.events).toHaveText(['shown', 'visibleChange:false', 'closed']);
    });

    test('close() emits visibleChange, then closed after the fade', async ({ page }) => {
      await openFrozen(page);
      const persistent = toast(page, 'persistent');

      await controls(page).persistentClose.click();
      await page.clock.runFor(FADE);

      await expect(persistent.locatorRoot).toBeHidden();
      await expect(persistent.events).toHaveText(['shown', 'visibleChange:false', 'closed']);
    });

    test('auto-hide emits visibleChange, updates the bound flag, then emits closed', async ({ page }) => {
      await openFrozen(page);
      const auto = toast(page, 'auto');
      await startAutoHide(page);

      await page.clock.runFor(DELAY + FADE);

      await expect(auto.locatorRoot).toBeHidden();
      await expect(auto.events).toHaveText(['shown', 'visibleChange:false', 'closed']);
      await expect(controls(page).autoVisibleFlag).toHaveText('false');
    });
  });

  test.describe('timer', () => {
    test('auto-hides after the delay', async ({ page }) => {
      await openFrozen(page);
      const auto = toast(page, 'auto');
      await startAutoHide(page);

      // startAutoHide already used RENDER of the delay.
      await page.clock.runFor(DELAY - RENDER - SLACK);
      await expect(auto.locatorRoot).toBeVisible();
      await expect(auto.events).toHaveText(['shown']);

      await page.clock.runFor(2 * SLACK + FADE);
      await expect(auto.locatorRoot).toBeHidden();
    });

    test('stays open without autoHide', async ({ page }) => {
      await openFrozen(page);

      await page.clock.runFor(10_000);

      await expect(toast(page, 'persistent').locatorRoot).toBeVisible();
      await expect(toast(page, 'persistent').events).toHaveText(['shown']);
    });

    test('stays open after autoHide is turned off', async ({ page }) => {
      await openFrozen(page);
      const auto = toast(page, 'auto');
      await startAutoHide(page);

      await controls(page).autoToggleAutoHide.click();
      await page.clock.runFor(10_000);

      await expect(auto.locatorRoot).toBeVisible();
      await expect(auto.events).toHaveText(['shown']);
    });

    test('restarts with a new delay value', async ({ page }) => {
      await openFrozen(page);
      const auto = toast(page, 'auto');
      await startAutoHide(page);

      await page.clock.runFor(1000 - RENDER);
      await controls(page).autoDelay1000.click();

      // A restart with 1000ms hides at 2000ms, well before the original 3000ms.
      await page.clock.runFor(1000 - SLACK);
      await expect(auto.locatorRoot).toBeVisible();
      await page.clock.runFor(2 * SLACK + FADE);
      await expect(auto.locatorRoot).toBeHidden();
      await expect(auto.events).toHaveText(['shown', 'visibleChange:false', 'closed']);
    });
  });

  test.describe('pause and resume', () => {
    test('hover pauses the timer and leaving resumes it with the remaining time', async ({ page }) => {
      await openFrozen(page);
      const auto = toast(page, 'auto');
      await startAutoHide(page);

      await page.clock.runFor(1000 - RENDER);
      await auto.locatorRoot.hover();
      await page.clock.runFor(10_000);
      await expect(auto.locatorRoot).toBeVisible();

      await page.mouse.move(0, 0);
      // 2000ms were left, so it closes at 2000ms, not after a fresh 3000ms.
      await page.clock.runFor(2000 - SLACK);
      await expect(auto.locatorRoot).toBeVisible();
      await page.clock.runFor(2 * SLACK + FADE);
      await expect(auto.events).toHaveText(['shown', 'visibleChange:false', 'closed']);
      await expect(auto.locatorRoot).toBeHidden();
    });

    test('focus pauses the timer and blur resumes it with the remaining time', async ({ page }) => {
      await openFrozen(page);
      const auto = toast(page, 'auto');
      await startAutoHide(page);

      await page.clock.runFor(1000 - RENDER);
      await auto.actionButton.focus();
      await page.clock.runFor(10_000);
      await expect(auto.locatorRoot).toBeVisible();

      await controls(page).after.focus();
      await page.clock.runFor(2000 - SLACK);
      await expect(auto.locatorRoot).toBeVisible();
      await page.clock.runFor(2 * SLACK + FADE);
      await expect(auto.events).toHaveText(['shown', 'visibleChange:false', 'closed']);
      await expect(auto.locatorRoot).toBeHidden();
    });

    test('stays paused until both hover and focus end', async ({ page }) => {
      await openFrozen(page);
      const auto = toast(page, 'auto');
      await startAutoHide(page);

      await page.clock.runFor(1000 - RENDER);
      await auto.locatorRoot.hover();
      await auto.actionButton.focus();

      // Leaving with the pointer keeps the focus pause.
      await page.mouse.move(0, 0);
      await page.clock.runFor(10_000);
      await expect(auto.locatorRoot).toBeVisible();

      // Hovering again and then blurring keeps the pointer pause.
      await auto.locatorRoot.hover();
      await controls(page).after.focus();
      await page.clock.runFor(10_000);
      await expect(auto.locatorRoot).toBeVisible();
      await expect(auto.events).toHaveText(['shown']);

      await page.mouse.move(0, 0);
      await page.clock.runFor(2000 - SLACK);
      await expect(auto.locatorRoot).toBeVisible();
      await page.clock.runFor(2 * SLACK + FADE);
      await expect(auto.events).toHaveText(['shown', 'visibleChange:false', 'closed']);
    });

    test('moving focus between the action and close buttons loses no time', async ({ page }) => {
      await openFrozen(page);
      const auto = toast(page, 'auto');
      await startAutoHide(page);

      await page.clock.runFor(1000 - RENDER);
      await auto.actionButton.focus();
      await page.keyboard.press('Tab');
      await expect(auto.closeButton).toBeFocused();
      await page.clock.runFor(10_000);
      await expect(auto.locatorRoot).toBeVisible();

      await controls(page).after.focus();
      await page.clock.runFor(2000 - SLACK);
      await expect(auto.locatorRoot).toBeVisible();
      await page.clock.runFor(2 * SLACK + FADE);
      await expect(auto.events).toHaveText(['shown', 'visibleChange:false', 'closed']);
    });
  });

  test.describe('keyboard and focus', () => {
    test('Enter and Space on the action run it and keep the toast open', async ({ page }) => {
      await openFrozen(page);
      const persistent = toast(page, 'persistent');

      await persistent.actionButton.focus();
      await page.keyboard.press('Enter');
      await page.clock.runFor(RENDER);
      await expect(controls(page).persistentActions).toHaveText('1');
      await page.keyboard.press('Space');
      await page.clock.runFor(RENDER);
      await expect(controls(page).persistentActions).toHaveText('2');

      await page.clock.runFor(FADE);
      await expect(persistent.locatorRoot).toBeVisible();
      await expect(persistent.actionButton).toBeFocused();
      await expect(persistent.events).toHaveText(['shown']);
    });

    test('Enter on the close button closes the toast', async ({ page }) => {
      await openFrozen(page);
      const persistent = toast(page, 'persistent');

      await persistent.closeButton.focus();
      await page.keyboard.press('Enter');
      await page.clock.runFor(FADE);

      await expect(persistent.locatorRoot).toBeHidden();
      await expect(persistent.events).toHaveText(['shown', 'visibleChange:false', 'closed']);
    });

    test('Space on the close button closes the toast', async ({ page }) => {
      await openFrozen(page);
      const persistent = toast(page, 'persistent');

      await persistent.closeButton.focus();
      await page.keyboard.press('Space');
      await page.clock.runFor(FADE);

      await expect(persistent.locatorRoot).toBeHidden();
      await expect(persistent.events).toHaveText(['shown', 'visibleChange:false', 'closed']);
    });

    test('Tab goes through each toast action, then its close button, and the toast itself is skipped', async ({
      page
    }) => {
      await openFrozen(page);
      const auto = toast(page, 'auto');
      const persistent = toast(page, 'persistent');

      await controls(page).before.focus();
      for (const target of [
        auto.actionButton,
        auto.closeButton,
        persistent.actionButton,
        persistent.closeButton,
        controls(page).after
      ]) {
        await page.keyboard.press('Tab');
        await expect(target).toBeFocused();
      }

      await page.keyboard.press('Shift+Tab');
      await expect(persistent.closeButton).toBeFocused();
    });

    test('opening a toast leaves focus on the control that opened it', async ({ page }) => {
      await openFrozen(page);
      const persistent = toast(page, 'persistent');
      const open = controls(page).persistentOpen;

      await controls(page).persistentClose.click();
      await page.clock.runFor(FADE);
      await open.click();
      await page.clock.runFor(FADE);

      await expect(persistent.locatorRoot).toBeVisible();
      await expect(open).toBeFocused();
    });

    test('a toast reached with Tab does not auto-hide until focus leaves it', async ({ page }) => {
      await openFrozen(page);
      const auto = toast(page, 'auto');
      await startAutoHide(page);

      await page.clock.runFor(1000 - RENDER);
      await controls(page).before.focus();
      await page.keyboard.press('Tab');
      await expect(auto.actionButton).toBeFocused();

      await page.clock.runFor(DELAY * 5);
      await expect(auto.locatorRoot).toBeVisible();
      await expect(auto.events).toHaveText(['shown']);

      // Shift+Tab leaves the toast; the 2000ms that were left then run out.
      await page.keyboard.press('Shift+Tab');
      await expect(controls(page).before).toBeFocused();
      await page.clock.runFor(2000 - SLACK);
      await expect(auto.locatorRoot).toBeVisible();
      await page.clock.runFor(2 * SLACK + FADE);
      await expect(auto.events).toHaveText(['shown', 'visibleChange:false', 'closed']);
    });

    test('clicking the action runs it and keeps the toast open', async ({ page }) => {
      await openFrozen(page);
      const persistent = toast(page, 'persistent');

      await persistent.actionButton.click();
      await page.clock.runFor(FADE);

      await expect(controls(page).persistentActions).toHaveText('1');
      await expect(persistent.locatorRoot).toBeVisible();
      await expect(persistent.events).toHaveText(['shown']);
    });
  });

  test.describe('reopening', () => {
    // Marks the df-toast host, so a test can check that reopening reuses it instead of creating a new one.
    const markHost = (page: Page, id: ToastId) =>
      page.locator(`[test-id="${id}-toast"]`).evaluate((host) => host.setAttribute('data-instance', 'original'));
    const hostMark = (page: Page, id: ToastId) => page.locator(`[test-id="${id}-toast"]`).getAttribute('data-instance');

    test('open() reopens the same toast and emits visibleChange then shown', async ({ page }) => {
      await openFrozen(page);
      const persistent = toast(page, 'persistent');
      await markHost(page, 'persistent');

      await persistent.closeButton.click();
      await page.clock.runFor(FADE);
      await controls(page).persistentOpen.click();
      await page.clock.runFor(FADE);

      await expect(persistent.locatorRoot).toBeVisible();
      await expect(persistent.events).toHaveText([
        'shown',
        'visibleChange:false',
        'closed',
        'visibleChange:true',
        'shown'
      ]);
      expect(await hostMark(page, 'persistent')).toBe('original');
    });

    test('[(visible)] reopens after auto-hide with a fresh full delay', async ({ page }) => {
      await openFrozen(page);
      const auto = toast(page, 'auto');
      await startAutoHide(page);
      await markHost(page, 'auto');

      await page.clock.runFor(DELAY + FADE);
      await expect(auto.locatorRoot).toBeHidden();

      await controls(page).autoVisible.click();
      await page.clock.runFor(RENDER);
      await expect(controls(page).autoVisibleFlag).toHaveText('true');
      await page.clock.runFor(FADE);
      await expect(auto.locatorRoot).toBeVisible();
      await expect(auto.events).toHaveText(['shown', 'visibleChange:false', 'closed', 'shown']);
      expect(await hostMark(page, 'auto')).toBe('original');

      // A fresh timer: still open just before a full delay, closed just after it.
      await page.clock.runFor(DELAY - RENDER - FADE - SLACK);
      await expect(auto.locatorRoot).toBeVisible();
      await page.clock.runFor(2 * SLACK + FADE);
      await expect(auto.locatorRoot).toBeHidden();
      await expect(controls(page).autoVisibleFlag).toHaveText('false');
    });

    test('a toast closed while hovered reopens with a fresh timer and no pause left over', async ({ page }) => {
      await openFrozen(page);
      const auto = toast(page, 'auto');
      await startAutoHide(page);

      // The pointer stays on the toast while its close button removes it, so no pointerleave fires.
      await auto.closeButton.click();
      await page.clock.runFor(FADE);
      await expect(auto.locatorRoot).toBeHidden();

      await controls(page).autoOpen.click();
      await page.clock.runFor(FADE);
      await expect(auto.locatorRoot).toBeVisible();

      await page.clock.runFor(DELAY - FADE - SLACK);
      await expect(auto.locatorRoot).toBeVisible();
      await page.clock.runFor(2 * SLACK + FADE);
      await expect(auto.locatorRoot).toBeHidden();
    });

    test('open() during the closing transition keeps the toast open without emitting closed', async ({ page }) => {
      await openFrozen(page);
      const persistent = toast(page, 'persistent');

      // Both clicks run in one task, so the fade-out has started but cannot have finished.
      await page.evaluate(() => {
        document.querySelector<HTMLButtonElement>('[test-id="persistent-close"]')!.click();
        document.querySelector<HTMLButtonElement>('[test-id="persistent-open"]')!.click();
      });
      await page.clock.runFor(FADE);

      await expect(persistent.locatorRoot).toBeVisible();
      await expect(persistent.events).toHaveText(['shown', 'visibleChange:false', 'visibleChange:true', 'shown']);
    });

    test('open() on an open toast emits nothing', async ({ page }) => {
      await openFrozen(page);
      const persistent = toast(page, 'persistent');

      await controls(page).persistentOpen.click();
      await page.clock.runFor(FADE);

      await expect(persistent.locatorRoot).toBeVisible();
      await expect(persistent.events).toHaveText(['shown']);
    });
  });
});
