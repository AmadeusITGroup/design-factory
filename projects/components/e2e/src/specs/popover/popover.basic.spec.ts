import { expect } from '@playwright/test';
import { test } from '../../test';

const placements = ['Top', 'Bottom', 'Left', 'Right'] as const;

// axe-core <= 4.14.0 reports aria-haspopup with aria-controls as incomplete (aria-valid-attr-value).
// Remove once the fix (https://github.com/dequelabs/axe-core/pull/5408) is released.
const nonLegacyAxeOptions = { ignoreIncomplete: ['aria-valid-attr-value'] };

test('basic screenshots', async ({ page, PopoverPO, snapshot, setView }) => {
  await setView({ media: 'md' });
  await page.goto('/popover/basic');

  for (const placement of placements) {
    await page.getByRole('button', { name: placement, exact: true }).click();
    await expect(PopoverPO.get().popover).toBeVisible();
    await snapshot.expect({
      suffix: `${placement.toLowerCase()}`
    });
    await page.keyboard.press('Escape');
    await expect(PopoverPO.get().popover).toBeHidden();
  }

  await setView({ theme: 'dark' });
  await page.getByRole('button', { name: 'Top', exact: true }).click();
  await expect(PopoverPO.get().popover).toBeVisible();
  await snapshot.expect({ suffix: 'dark-top' });
});

test('basic axe and a11y snapshot', async ({ page, PopoverPO, axe, snapshot, legacy, setView }) => {
  await setView({ media: 'md' });
  await page.goto('/popover/basic');
  await page.getByRole('button', { name: 'Top', exact: true }).click();
  await expect(PopoverPO.get().popover).toBeVisible();
  await snapshot.expectA11y();
  await axe(legacy ? undefined : nonLegacyAxeOptions);
  await setView({ theme: 'dark' });
  await axe(legacy ? undefined : nonLegacyAxeOptions);
});
