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
