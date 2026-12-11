import { expect } from '@playwright/test';
import { test } from '../../test';

test('items are tab stops and activate with the keyboard @non-legacy', async ({ page }) => {
  await page.goto('/list-group/button');
  const buttons = page.locator('#list-group-buttons button');

  // The disabled item (index 2) is skipped
  await buttons.nth(0).focus();
  await page.keyboard.press('Tab');
  await expect(buttons.nth(1)).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(buttons.nth(2)).not.toBeFocused();

  await buttons.nth(1).focus();
  await page.keyboard.press('Space');
  await expect(buttons.nth(1)).toHaveAttribute('aria-current', 'true');
  await expect(buttons.nth(0)).not.toHaveAttribute('aria-current');
  await page.keyboard.press('Shift+Tab');
  await page.keyboard.press('Enter');
  await expect(buttons.nth(0)).toHaveAttribute('aria-current', 'true');
  await expect(buttons.nth(1)).not.toHaveAttribute('aria-current');
});

test('disabled items cannot be activated @non-legacy', async ({ page }) => {
  await page.goto('/list-group/button');
  const disabledButton = page.locator('#list-group-buttons button').nth(2);

  await expect(disabledButton).toBeDisabled();
  await disabledButton.click({ force: true });
  await expect(disabledButton).not.toHaveAttribute('aria-current');
  await expect(page.locator('#list-group-buttons button').nth(0)).toHaveAttribute('aria-current', 'true');
});

test('static structured rows only expose their independent actions as tab stops @non-legacy', async ({ page }) => {
  await page.goto('/list-group/structured');
  const actions = page.locator('#list-group-static button');

  await actions.nth(0).focus();
  await page.keyboard.press('Tab');
  await expect(actions.nth(1)).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(actions.nth(2)).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.locator('#list-group-buttons button').nth(0)).toBeFocused();
});
