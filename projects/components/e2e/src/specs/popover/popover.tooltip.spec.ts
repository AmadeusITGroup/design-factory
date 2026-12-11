import { expect } from '@playwright/test';
import { test } from '../../test';

test('clicking a tooltip inside the popover does not close it @non-legacy', async ({ page, PopoverPO, TooltipPO }) => {
  await page.goto('/popover/tooltip');
  const popover = PopoverPO.get().popover;
  const trigger = page.getByRole('button', { name: 'Open popover' });

  await trigger.click();
  await expect(popover).toBeVisible();

  await page.getByRole('button', { name: 'Show tooltip' }).hover();
  const tooltip = TooltipPO.get().tooltip;
  await expect(tooltip).toBeVisible();
  await tooltip.click();
  await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  await expect(tooltip).toBeVisible();
  await expect(popover).toBeVisible();
});

test('clicking outside closes the popover and its tooltip @non-legacy', async ({ page, PopoverPO, TooltipPO }) => {
  await page.goto('/popover/tooltip');
  const popover = PopoverPO.get().popover;
  const trigger = page.getByRole('button', { name: 'Open popover' });
  const tooltip = TooltipPO.get().tooltip;

  await trigger.click();
  await expect(popover).toBeVisible();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('button', { name: 'Show tooltip' })).toBeFocused();
  await expect(tooltip).toBeVisible();

  await page.getByRole('button', { name: 'After' }).click();
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await expect(popover).toBeHidden();
  await expect(tooltip).toBeHidden();
});
