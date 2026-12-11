import { expect } from '@playwright/test';
import { test } from '../../test';

test('custom hearts rendering @legacy', async ({ page, snapshot, RatingPO, setView }) => {
  await setView({ media: 'xs' });
  await page.goto('/rating/custom');

  const rating = RatingPO.get();
  await snapshot.expect();
  await expect(rating.stars.first()).toHaveClass(/fa-heart/);
  await expect(rating.fills.first()).toHaveClass(/fa-heart/);
});
