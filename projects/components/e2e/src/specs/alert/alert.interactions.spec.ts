import { expect } from '@playwright/test';
import { test } from '../../test';

test('close on click', async ({ page, AlertPO }) => {
  await page.goto('/alert/basic');
  const alert = AlertPO.get();
  await expect(alert.locatorRoot).toBeVisible();

  await alert.close();
  await expect(alert.locatorRoot).toBeHidden();
});

for (const key of ['Enter', 'Space'] as const) {
  test(`close with keyboard ${key}`, async ({ page, AlertPO }) => {
    await page.goto('/alert/basic');
    const alert = AlertPO.get();
    await expect(alert.locatorRoot).toBeVisible();

    await alert.closeWithKeyboard(key);
    await expect(alert.locatorRoot).toBeHidden();
  });

  test(`expand collapsed content with keyboard ${key}`, async ({ page, AlertPO }) => {
    await page.goto('/alert/collapsible');
    const alert = AlertPO.get();
    await expect(alert.collapsedContent).toBeHidden();

    await alert.toggleCollapseWithKeyboard(key);
    await expect(alert.collapsedContent).toBeVisible();
  });
}

test('tab navigation between alert controls', async ({ page, AlertPO }) => {
  await page.goto('/alert/collapsible');
  const alert = AlertPO.get();

  await alert.collapseButton.focus();
  await expect(alert.collapseButton).toBeFocused();

  await page.keyboard.press('Tab');
  await expect(alert.closeButton).toBeFocused();

  await page.keyboard.press('Shift+Tab');
  await expect(alert.collapseButton).toBeFocused();
});
