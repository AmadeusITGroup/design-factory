import { expect } from '@playwright/test';
import { test } from '../../test';

test('template content @legacy', async ({ page, snapshot, setView, TooltipPO }) => {
  await setView({ media: 'xs' });
  await page.goto('/tooltip/tplcontent');
  const tooltip = TooltipPO.get();

  await page.getByRole('button').hover();
  await expect(tooltip.tooltip).toBeVisible();
  await snapshot.expect();
});
