import { expect } from '@playwright/test';
import { test } from '../../test';

const views = [
  { theme: 'light', rtl: false },
  { theme: 'dark', rtl: false },
  { theme: 'light', rtl: true }
] as const;

test('states', async ({ page, snapshot, setView }) => {
  for (const { theme, rtl } of views) {
    await setView({ media: 'xs', theme, rtl });
    await page.goto('/rating/states');

    await snapshot.expect();
  }
});

test('states axe and a11y snapshot', async ({ page, snapshot, axe, legacy, setView }) => {
  await setView({ media: 'xs' });
  await page.goto('/rating/states');
  await snapshot.expectA11y();
  await axe(legacy ? { ignoreIncomplete: ['color-contrast'] } : undefined);

  await setView({ media: 'xs', theme: 'dark' });
  await axe(legacy ? { ignoreIncomplete: ['color-contrast'] } : undefined);
});

test('cursor states', async ({ page, RatingPO, setView }) => {
  await setView({ media: 'xs' });
  await page.goto('/rating/states');

  for (const [index, cursor] of ['pointer', 'default', 'not-allowed'].entries()) {
    await expect(RatingPO.get(index).stars.first()).toHaveCSS('cursor', cursor);
  }
});
