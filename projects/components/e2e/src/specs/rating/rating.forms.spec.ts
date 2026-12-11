import { expect } from '@playwright/test';
import { test } from '../../test';

for (const theme of ['light', 'dark'] as const) {
  test(`forms ${theme}`, async ({ page, snapshot, axe, RatingPO, setView }) => {
    await setView({ media: 'xs', theme });
    await page.goto('/rating/forms');

    await snapshot.expect();
    await axe();

    const rating = RatingPO.get();
    await rating.hoverStar(2);
    await snapshot.expect({ suffix: 'hover' });

    await rating.clickStar(2);
    await page.mouse.move(0, 0);
    await snapshot.expect({ suffix: 'click' });
    await axe();
  });
}

test('resetting a required rating makes the form invalid again @non-legacy', async ({ page, RatingPO, setView }) => {
  await setView({ media: 'xs' });
  await page.goto('/rating/forms');

  const rating = RatingPO.get();
  const label = page.locator('label.df-label');
  const error = page.getByText('Please rate us', { exact: true });
  const validFeedback = page.getByText('Thanks!', { exact: true });
  const labelId = await label.getAttribute('id');
  const errorId = await error.getAttribute('id');

  expect(labelId).not.toBeNull();
  expect(errorId).not.toBeNull();
  await expect(label).not.toHaveAttribute('for', /.+/);
  await expect(rating.locatorRoot).toHaveAttribute('aria-labelledby', labelId!);
  await expect(rating.locatorRoot).toHaveAttribute('aria-required', 'true');
  await expect(rating.locatorRoot).toHaveAttribute('aria-describedby', `rating-description ${errorId}`);
  await expect(rating.locatorRoot).toHaveAttribute('aria-invalid', 'true');
  await expect(error).toBeVisible();
  await expect(validFeedback).toHaveCount(0);

  await rating.clickStar(3);
  await expect(error).toHaveCount(0);
  await expect(validFeedback).toBeVisible();
  const validFeedbackId = await validFeedback.getAttribute('id');
  expect(validFeedbackId).not.toBeNull();
  await expect(rating.locatorRoot).toHaveAttribute('aria-describedby', `rating-description ${validFeedbackId}`);
  await expect(rating.locatorRoot).not.toHaveAttribute('aria-invalid', 'true');

  await rating.clickStar(3);
  await rating.expectAria({ now: 0, valueText: 'Rating: 0 out of 5 stars' });
  await expect(rating.locatorRoot).toHaveAttribute('aria-describedby', `rating-description ${errorId}`);
  await expect(rating.locatorRoot).toHaveAttribute('aria-invalid', 'true');
  await expect(error).toBeVisible();
  await expect(validFeedback).toHaveCount(0);
});
