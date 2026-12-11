import { expect } from '@playwright/test';
import { test } from '../../../test';

test('shows its information tooltip on hover and keyboard focus @non-legacy', async ({ page, TooltipPO }) => {
  await page.goto('/label/tooltip');

  const trigger = page.getByRole('button', { name: 'More information about travel document value' });
  const tooltip = TooltipPO.get();

  await trigger.hover();
  await expect(tooltip.tooltip).toBeVisible();
  await expect(tooltip.tooltip).toHaveText('Use the value shown on your travel document');

  await page.mouse.move(0, 0);
  await expect(tooltip.tooltip).toBeHidden();

  await trigger.focus();
  await expect(trigger).toBeFocused();
  await expect(tooltip.tooltip).toBeVisible();

  await page.keyboard.press('Escape');
  await expect(tooltip.tooltip).toBeHidden();
});
