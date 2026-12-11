import { DfPageLoaderLegacyPO } from '@design-factory/page-objects';
import { expect, type Locator, type Page } from '@playwright/test';
import { test } from '../../test';

const themes = ['light', 'dark'] as const;
const route = '/progressindicator/page-loader';
const snapshotRoute = `${route}?duration=60000`;
const loadingDuration = 1000;

const openFrozen = async (page: Page, { scroll = false } = {}) => {
  await page.clock.install({ time: 0 });
  await page.goto(`${route}?duration=${loadingDuration}${scroll ? '&scenario=scroll' : ''}`);
  await page.clock.pauseAt(60_000);
};

const focusInDialog = (dialog: Locator) =>
  dialog.evaluate((element) => {
    const { activeElement, body } = element.ownerDocument;
    return activeElement === body || element.contains(activeElement);
  });

test.describe('page loader @legacy', () => {
  test('spinner on the page backdrop', async ({ page, setView, snapshot, axe }) => {
    await page.goto(snapshotRoute);
    const loader = new DfPageLoaderLegacyPO(page);
    await page.getByRole('button', { name: 'Start loading' }).click();
    await expect(loader.indicator).toBeVisible();
    await snapshot.expectA11y(loader);
    for (const theme of themes) {
      await setView({ theme });
      await snapshot.expect({ crop: { target: loader.visualRoot, padding: 8 } });
      await axe({ selector: loader.getComponentSelector() });
    }
  });

  test('shows and removes the separate backdrop', async ({ page }) => {
    await openFrozen(page);
    const loader = new DfPageLoaderLegacyPO(page);
    await page.getByRole('button', { name: 'Start loading' }).click();
    await page.clock.runFor(32);
    await expect(loader.backdrop).toBeVisible();
    await page.clock.runFor(loadingDuration);
    await expect(loader.backdrop).toBeHidden();
  });
});

test('blocks the page and restores it when loading finishes', async ({ page, setView, PageLoaderPO }) => {
  await setView({ media: 'xs', height: 300 });
  await openFrozen(page, { scroll: true });
  const loader = PageLoaderPO.get();
  const body = page.locator('body');
  const sync = page.getByRole('checkbox', { name: 'Sync' });
  const scrollY = () => page.evaluate(() => window.scrollY);
  await expect(loader.locatorRoot).toBeHidden();
  await page.getByRole('button', { name: 'Start loading' }).click();
  await page.clock.runFor(32);

  await expect(loader.indicator).toBeVisible();
  await expect(body).toHaveAttribute('aria-busy', 'true');
  await sync.click({ force: true });
  await expect(sync).not.toBeChecked();

  await page.clock.runFor(loadingDuration);
  await expect(loader.locatorRoot).toBeHidden();
  await expect(body).not.toHaveAttribute('aria-busy', /.*/);
  await sync.check();
  await page.mouse.wheel(0, 500);
  await expect.poll(scrollY).toBeGreaterThan(0);
});

test.describe('page loader dialog @non-legacy', () => {
  test('keeps focus off the page and stays open on Escape', async ({ page, PageLoaderPO }) => {
    await openFrozen(page);
    const dialog = PageLoaderPO.get().locatorRoot;
    await page.getByRole('button', { name: 'Start loading' }).click();
    await expect(dialog).toHaveAccessibleName('Loading booking');
    await page.keyboard.press('Escape');
    await expect(dialog).toBeVisible();
    for (const key of ['Tab', 'Tab', 'Shift+Tab']) {
      await page.keyboard.press(key);
      expect(await focusInDialog(dialog)).toBe(true);
    }
  });

  test('locks page scrolling while the dialog is open', async ({ page, setView, PageLoaderPO }) => {
    await setView({ media: 'xs', height: 300 });
    await openFrozen(page, { scroll: true });
    await page.getByRole('button', { name: 'Start loading' }).click();
    await expect(PageLoaderPO.get().locatorRoot).toBeVisible();
    await page.mouse.wheel(0, 500);
    await page.clock.runFor(32);
    expect(await page.evaluate(() => window.scrollY)).toBe(0);
  });

  test('keeps one dialog open and the page busy until all operations finish', async ({ page, PageLoaderPO }) => {
    await openFrozen(page);
    const dialog = PageLoaderPO.get().locatorRoot;
    const body = page.locator('body');
    const start = page.getByRole('button', { name: 'Start loading' });
    await start.click();
    await page.clock.runFor(loadingDuration / 2);
    await start.dispatchEvent('click');
    await expect(page.getByRole('dialog')).toHaveCount(1);
    await page.clock.runFor(loadingDuration / 2);
    await expect(dialog).toBeVisible();
    await expect(body).toHaveAttribute('aria-busy', 'true');
    await page.clock.runFor(loadingDuration / 2);
    await expect(dialog).toHaveCount(0);
    await expect(body).not.toHaveAttribute('aria-busy', /.*/);
  });

  test('keeps the indicator centered as the dialog opens and closes', async ({ page, PageLoaderPO }) => {
    await openFrozen(page);

    const positions = await page.getByRole('button', { name: 'Start loading' }).evaluateHandle(
      (button, { selector, duration }) => {
        (button as HTMLButtonElement).click();
        const dialog = document.querySelector<HTMLDialogElement>(selector)!;
        const indicator = dialog.querySelector('df-loader')!;
        const offset = () => {
          const { x, y, width, height } = indicator.getBoundingClientRect();
          return [Math.abs(x + width / 2 - window.innerWidth / 2), Math.abs(y + height / 2 - window.innerHeight / 2)];
        };

        return {
          opening: offset(),
          opened: Promise.all(dialog.getAnimations().map((animation) => animation.finished)).then(offset),
          // Sample in the next timer callback after the route closes the loader.
          closing: new Promise<ReturnType<typeof offset>>((resolve) => setTimeout(() => resolve(offset()), duration))
        };
      },
      { selector: PageLoaderPO.get().getComponentSelector(), duration: loadingDuration }
    );

    const opened = await positions.evaluate((positions) => positions.opened);
    await page.clock.runFor(loadingDuration);
    const { opening, closing } = await positions.evaluate(async ({ opening, closing }) => ({
      opening,
      closing: await closing
    }));
    await expect(page.locator('body')).not.toHaveAttribute('aria-busy', /.*/);
    for (const [phase, [x, y]] of Object.entries({ opening, opened, closing })) {
      expect(x, `${phase}: horizontal offset`).toBeLessThanOrEqual(1);
      expect(y, `${phase}: vertical offset`).toBeLessThanOrEqual(1);
    }
  });

  test('modal backdrop and contrast', async ({ page, setView, snapshot, axe, PageLoaderPO }) => {
    await setView({ media: 'xs', height: 300 });
    await page.goto(snapshotRoute);
    await page.getByRole('button', { name: 'Start loading' }).click();
    await snapshot.expectA11y(PageLoaderPO.get(), { suffix: 'dialog' });
    for (const theme of themes) {
      await setView({ theme, height: 300 });
      await snapshot.expect({ fullViewport: true, suffix: 'dialog' });
      await axe();
    }
  });
});
