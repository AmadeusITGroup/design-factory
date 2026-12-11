import { expect } from '@playwright/test';
import { test } from '../../test';

test('interactions with mouse and keyboard', async ({ page, RatingPO, setView }) => {
  await setView({ media: 'xs' });
  await page.goto('/rating/basic');

  const rating = RatingPO.get();
  await rating.expectAria({ min: 0, max: 5, now: 3, valueText: '3 out of 5' });

  await rating.clickStar(5);
  await rating.expectAria({ now: 5, valueText: '5 out of 5' });

  await rating.focus();
  await rating.press('ArrowRight');
  await rating.expectAria({ now: 5, valueText: '5 out of 5' });

  await rating.press('ArrowLeft');
  await rating.expectAria({ now: 4, valueText: '4 out of 5' });

  await rating.press('ArrowDown');
  await rating.expectAria({ now: 3, valueText: '3 out of 5' });

  await rating.press('ArrowUp');
  await rating.expectAria({ now: 4, valueText: '4 out of 5' });

  await rating.press('Home');
  await rating.expectAria({ now: 0, valueText: '0 out of 5' });

  await rating.press('ArrowLeft');
  await rating.expectAria({ now: 0, valueText: '0 out of 5' });

  await rating.press('End');
  await rating.expectAria({ now: 5, valueText: '5 out of 5' });

  await rating.hoverStar(2);
  await rating.expectAria({ now: 2, valueText: '2 out of 5' });

  await page.mouse.move(0, 0);
  await rating.expectAria({ now: 5, valueText: '5 out of 5' });
});

test('Page Up and Page Down keyboard behavior @non-legacy', async ({ page, RatingPO, setView }) => {
  await setView({ media: 'xs' });
  await page.goto('/rating/basic');

  const rating = RatingPO.get();
  await rating.focus();

  await rating.press('PageDown');
  await rating.expectAria({ now: 0, valueText: '0 out of 5' });

  await rating.press('PageUp');
  await rating.expectAria({ now: 5, valueText: '5 out of 5' });
});

test('clicking the selected rating resets it when resettable', async ({ page, RatingPO, setView }) => {
  await setView({ media: 'xs' });
  await page.goto('/rating/basic');

  const rating = RatingPO.get();
  await rating.focus();
  await rating.press('Home');
  await rating.expectAria({ now: 0, valueText: '0 out of 5' });

  await rating.clickStar(3);
  await rating.expectAria({ now: 3, valueText: '3 out of 5' });

  await rating.clickStar(3);
  await rating.expectAria({ now: 0, valueText: '0 out of 5' });
});

test('keyboard behavior keeps ng-bootstrap semantics in RTL', async ({ page, RatingPO, setView }) => {
  await setView({ media: 'xs', rtl: true });
  await page.goto('/rating/basic');

  const rating = RatingPO.get();
  await rating.focus();
  await rating.expectAria({ now: 3, valueText: '3 out of 5' });

  await rating.press('ArrowLeft');
  await rating.expectAria({ now: 2, valueText: '2 out of 5' });

  await rating.press('ArrowRight');
  await rating.expectAria({ now: 3, valueText: '3 out of 5' });

  await rating.press('ArrowDown');
  await rating.expectAria({ now: 2, valueText: '2 out of 5' });

  await rating.press('ArrowUp');
  await rating.expectAria({ now: 3, valueText: '3 out of 5' });
});

test('readonly and disabled ratings ignore mouse and keyboard interactions', async ({ page, RatingPO, setView }) => {
  await setView({ media: 'xs' });
  await page.goto('/rating/states');

  const readonlyRating = RatingPO.get(1);
  await readonlyRating.expectAria({ now: 2, valueText: '2 out of 5' });
  await expect(readonlyRating.locatorRoot).toHaveAttribute('aria-readonly', 'true');
  await readonlyRating.hoverStar(5);
  await readonlyRating.expectAria({ now: 2, valueText: '2 out of 5' });
  await readonlyRating.clickStar(5);
  await readonlyRating.expectAria({ now: 2, valueText: '2 out of 5' });
  await readonlyRating.locatorRoot.dispatchEvent('keydown', { key: 'End' });
  await readonlyRating.expectAria({ now: 2, valueText: '2 out of 5' });

  const disabledRating = RatingPO.get(2);
  await disabledRating.expectAria({ now: 2, valueText: '2 out of 5' });
  await expect(disabledRating.locatorRoot).toHaveAttribute('aria-disabled', 'true');
  await disabledRating.hoverStar(5);
  await disabledRating.expectAria({ now: 2, valueText: '2 out of 5' });
  await disabledRating.clickStar(5);
  await disabledRating.expectAria({ now: 2, valueText: '2 out of 5' });
  await disabledRating.locatorRoot.dispatchEvent('keydown', { key: 'End' });
  await disabledRating.expectAria({ now: 2, valueText: '2 out of 5' });
});

test('readonly ratings remain focusable by default @non-legacy', async ({ page, RatingPO, setView }) => {
  await setView({ media: 'xs' });
  await page.goto('/rating/states');

  const readonlyRating = RatingPO.get(1);
  await expect(readonlyRating.locatorRoot).toHaveAttribute('tabindex', '0');
  await readonlyRating.focus();
  await expect(readonlyRating.locatorRoot).toBeFocused();
});
