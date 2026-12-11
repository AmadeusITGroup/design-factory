import { expect } from '@playwright/test';
import { test } from '../../test';

const sizes = ['Small', 'Large'] as const;

test('sizes screenshots', async ({ page, PopoverPO, snapshot, setView }) => {
  await setView({ media: 'md' });
  await page.goto('/popover/basic');

  for (const size of sizes) {
    await page.getByRole('button', { name: size, exact: true }).click();
    await expect(PopoverPO.get().popover).toBeVisible();
    await snapshot.expect({
      suffix: size.toLowerCase()
    });
    await page.keyboard.press('Escape');
    await expect(PopoverPO.get().popover).toBeHidden();
  }
});
