import { expect } from '@playwright/test';
import { test } from '../../test';

test('sizes @legacy', async ({ page, snapshot, setView }) => {
  for (const view of [{}, { theme: 'dark' }, { rtl: true, theme: 'light' }] as const) {
    await setView({ media: 'sm', ...view });
    await page.goto('/select/sizes');
    await snapshot.expect();
  }
});

test('opened sizes @legacy', async ({ page, snapshot, setView }) => {
  await setView({ media: 'sm' });
  await page.goto('/select/sizes');
  for (const size of ['sm', 'md', 'lg']) {
    for (const variant of ['single', 'multiple', 'badges']) {
      const input = page.locator(`#${size}-${variant}`);
      await page.locator('ng-select').filter({ has: input }).click();
      await expect(input).toHaveAttribute('aria-expanded', 'true');
      await page.getByRole('listbox').scrollIntoViewIfNeeded();
      await snapshot.expect({
        crop: { target: page.locator('ng-dropdown-panel') },
        suffix: `${size}-${variant}-opened`
      });
      await input.press('Escape');
    }
  }
});
