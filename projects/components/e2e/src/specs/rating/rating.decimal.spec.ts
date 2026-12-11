import { expect } from '@playwright/test';
import { test } from '../../test';

test('decimal rendering @legacy', async ({ page, snapshot, setView }) => {
  for (const rtl of [false, true] as const) {
    await setView({ media: 'xs', rtl });
    await page.goto('/rating/decimal');

    await snapshot.expect();
  }
});

test('decimal rendering @non-legacy', async ({ page, snapshot, axe, RatingPO, setView }) => {
  for (const rtl of [false, true] as const) {
    await setView({ media: 'xs', rtl });
    await page.goto('/rating/decimal');

    const rating = RatingPO.get();
    await expect(rating.stars).toHaveCount(5);
    await expect(rating.fills).toHaveCount(5);
    await expect(rating.locatorRoot.locator('.df-rating-value')).toHaveCount(0);
    await rating.expectAria({ min: 0, max: 5, now: 2.5, valueText: '2.5 out of 5' });

    await snapshot.expect();
    await axe();
  }
});
