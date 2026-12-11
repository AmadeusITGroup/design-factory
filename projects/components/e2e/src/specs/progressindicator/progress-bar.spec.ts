import { expect } from '@playwright/test';
import { test } from '../../test';

test.describe('progress bar', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/progressindicator/progressbar');
  });

  test('visual variants and contrast', async ({ page, setView, snapshot, axe }) => {
    const variants = page.locator('#progress-bar-variants');
    for (const theme of ['light', 'dark'] as const) {
      await setView({ theme });
      await snapshot.expect({ crop: { target: variants, padding: 8 } });
      await axe({ selector: '#progress-bar-variants' });
    }
    await setView({ theme: 'light', rtl: true });
    await snapshot.expect({ crop: { target: variants, padding: 8 } });
  });

  test('exposes progress semantics', async ({ page, snapshot, ProgressBarPO }) => {
    const variants = page.locator('#progress-bar-variants');
    const determinate = ProgressBarPO.get(0).indicator;
    await expect(determinate).toHaveAttribute('aria-valuemin', '0');
    await expect(determinate).toHaveAttribute('aria-valuemax', '60');
    await expect(determinate).toHaveAttribute('aria-valuenow', '30');
    await expect(determinate).toHaveAttribute('aria-valuetext', 'Uploaded 50%');
    await expect(determinate).toHaveAccessibleName('File upload');
    const indeterminate = ProgressBarPO.get(1).indicator;
    await expect(indeterminate).toBeVisible();
    await expect(indeterminate).not.toHaveAttribute('aria-valuenow', /.*/);
    await expect(indeterminate).toHaveAccessibleName('Preparing upload');
    await expect(ProgressBarPO.get(2).indicator).toHaveAccessibleName('Report upload');
    await snapshot.expectA11y(variants);
  });

  test('supports ariaLabelledBy @legacy', async ({ ProgressBarPO }) => {
    const complete = ProgressBarPO.get(4).indicator;
    await expect(complete).toHaveAccessibleName('Upload complete');
    await expect(complete).toHaveAttribute('aria-valuenow', '100');
  });

  test('starts and finishes observable-driven progress @legacy', async ({ page, ProgressBarPO }) => {
    const example = page.locator('#observable-progress-bar');
    const { indicator } = ProgressBarPO.get(5);

    await expect(indicator).toBeHidden();
    await example.getByRole('button', { name: 'Start' }).click();
    await expect(indicator).toBeVisible();
    await example.getByRole('button', { name: 'Stop' }).click();
    await expect(indicator).toHaveAttribute('aria-valuenow', '100');
    await expect(indicator).toBeHidden();
  });
});
