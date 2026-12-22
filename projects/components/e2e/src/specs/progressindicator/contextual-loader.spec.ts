import { expect } from '@playwright/test';
import { test } from '../../test';

const themes = ['light', 'dark'] as const;

test.describe('contextual loader @legacy', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/progressindicator/contextual');
  });

  test('dims the busy region and blocks only its controls while loading', async ({ page, setView, snapshot, axe }) => {
    const region = page.locator('#busy-region');
    const sync = region.getByRole('checkbox', { name: 'Sync' });
    const notify = page.getByRole('checkbox', { name: 'Notify me' });
    const status = region.getByRole('status');

    await page.getByRole('button', { name: 'Show spinner' }).click();
    await expect(region).toHaveAttribute('aria-busy', 'true');
    await expect(page.locator('body')).not.toHaveAttribute('aria-busy', /.*/);
    for (const theme of themes) {
      await setView({ theme });
      await snapshot.expect({ crop: { target: region, padding: 8 } });
      await axe({ selector: '#busy-region [role="status"]' });
    }
    await snapshot.expectA11y(status, { suffix: 'spinner' });

    await sync.click({ force: true });
    await expect(sync).not.toBeChecked();
    await notify.check();

    await page.getByRole('button', { name: 'Finish loading' }).click();
    await expect(status).toBeHidden();
    await expect(region).not.toHaveAttribute('aria-busy', /.*/);
    await sync.check();
  });

  test('accepts indeterminate progress bar content', async ({ page, setView, snapshot }) => {
    const region = page.locator('#busy-region');
    await page.getByRole('button', { name: 'Show progress bar' }).click();
    const progressBar = region.getByRole('progressbar');
    await expect(progressBar).toHaveAttribute('aria-valuetext', 'indeterminate');
    await snapshot.expectA11y(progressBar, { suffix: 'progress-bar' });
    for (const theme of themes) {
      await setView({ theme });
      await snapshot.expect({ crop: { target: region, padding: 8 }, suffix: 'progress-bar' });
    }
    await page.getByRole('button', { name: 'Finish loading' }).click();
    await expect(progressBar).toBeHidden();
  });
});

test.describe('loader overlay @non-legacy', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/progressindicator/contextual');
  });

  test('covers the busy region and makes only its content inert while loading', async ({
    page,
    setView,
    snapshot,
    axe
  }) => {
    const region = page.locator('#busy-region');
    const sync = region.getByRole('checkbox', { name: 'Sync' });
    const notify = page.getByRole('checkbox', { name: 'Notify me' });
    const loader = region.getByRole('progressbar', { name: 'Syncing' });

    for (const backdrop of ['alt', 'main']) {
      await page.getByRole('button', { name: `Show ${backdrop} backdrop` }).click();
      await expect(loader).toBeVisible();
      for (const theme of themes) {
        await setView({ theme });
        await snapshot.expect({ crop: { target: region, padding: 8 }, suffix: backdrop });
        await axe({ selector: '#busy-region' });
      }
    }
    await snapshot.expectA11y(loader, { suffix: 'overlay' });

    await expect(region.locator('.df-loader-overlay-content')).toHaveAttribute('inert', '');
    await sync.click({ force: true });
    await expect(sync).not.toBeChecked();
    await notify.check();

    await page.getByRole('button', { name: 'Finish loading' }).click();
    await expect(loader).toBeHidden();
    await sync.check();
  });

  test('renders a custom icon in the overlay', async ({ page, setView, snapshot, axe }) => {
    await page.goto('/progressindicator/contextual?icon=star');
    const region = page.locator('#busy-region');
    const loader = region.getByRole('progressbar', { name: 'Syncing' });

    for (const backdrop of ['alt', 'main']) {
      await page.getByRole('button', { name: `Show ${backdrop} backdrop` }).click();
      await expect(loader.locator('svg[data-icon="star"]')).toBeVisible();
      for (const theme of themes) {
        await setView({ theme });
        await snapshot.expect({ crop: { target: region, padding: 8 }, suffix: `custom-icon-${backdrop}` });
        await axe({ selector: '#busy-region' });
      }
    }
  });
});
