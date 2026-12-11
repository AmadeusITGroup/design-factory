import { test } from '../../test';

test('star states', async ({ page, snapshot, RatingPO, setView }) => {
  for (const theme of ['light', 'dark'] as const) {
    await setView({ theme, media: 'xs' });
    await page.goto('/rating/basic');

    const rating = RatingPO.get();
    await snapshot.expectForStates(rating.stars.first(), ['hover', 'active'], { suffix: 'star' });
    await snapshot.expectForStates(rating.locatorRoot, ['focus', 'focus:hover'], { suffix: 'rating' });
  }
});
