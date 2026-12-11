import { expect } from '@playwright/test';
import { test } from '../../test';

test(`overflow @non-legacy`, async ({ page, snapshot, setView, axe, TooltipPO }) => {
  for (const theme of ['light', 'dark'] as const) {
    for (const rtl of [true, false]) {
      await setView({ theme, rtl, media: 'md' });
      await page.goto('/tooltip/overflow');
      await snapshot.expect({ suffix: 'idle' });

      const tooltip = TooltipPO.get();
      const icon = page.locator('.df-tooltip-overflow-icon');
      const before = page.getByRole('button', { name: 'Before' });
      await before.focus();
      await page.keyboard.press('Tab');
      await expect(icon).toBeFocused();
      await snapshot.expect({ suffix: 'focus-visible' });
      await page.keyboard.press('Shift+Tab');
      await expect(tooltip.tooltip).toBeHidden();
    }

    await snapshot.expectA11y();
    await axe();
  }
});

test('overflow tooltip shrinks inside a flex container @non-legacy', async ({ page }) => {
  await page.goto('/tooltip/overflowflex');

  const overflow = page.locator('.df-tooltip-overflow').first();
  const overflowBox = await overflow.boundingBox();
  // Checks that the overflow tooltip is smaller than the container (200px)
  // when inside a flex container
  // This would not be the case if the tooltip did not have min-width: 0
  // in which case the browser would use the content size to determine the width
  // of the tooltip, which would be larger than 200px
  expect(overflowBox!.width).toBeLessThan(200);
});

test('tooltip keeps a stable correct size and position in a narrow viewport @non-legacy', async ({
  page,
  TooltipPO
}) => {
  // Narrower than the smallest breakpoint (xs = 360), so setView cannot express it: the loop only
  // reproduces when the viewport is too small for the tooltip in any placement.
  const NARROW_VIEWPORT = { width: 268, height: 375 };

  await page.setViewportSize(NARROW_VIEWPORT);
  await page.goto('/tooltip/overflow');

  const tooltip = TooltipPO.get();
  const trigger = page.locator('.df-tooltip-overflow-icon');
  await trigger.focus();

  await tooltip.expectStableInViewport();
});
