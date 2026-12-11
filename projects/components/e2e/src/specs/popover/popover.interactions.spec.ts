import { expect } from '@playwright/test';
import { test } from '../../test';

test('opens on click and closes on Escape', async ({ page, PopoverPO }) => {
  await page.goto('/popover/interactions');
  const popover = PopoverPO.get().popover;
  const trigger = page.getByRole('button', { name: 'Open popover' });

  await expect(popover).toBeHidden();
  await trigger.click();
  await expect(popover).toBeVisible();
  await expect(popover).toContainText('Popover content');
  await page.keyboard.press('Escape');
  await expect(popover).toBeHidden();
});

test('closes when clicking outside', async ({ page, PopoverPO }) => {
  await page.goto('/popover/interactions');
  const popover = PopoverPO.get().popover;

  await page.getByRole('button', { name: 'Open popover' }).click();
  await expect(popover).toBeVisible();
  await page.getByRole('button', { name: 'After' }).click();
  await expect(popover).toBeHidden();
});
