import { expect } from '@playwright/test';
import { test } from '../../test';

test.beforeEach(async ({ page }) => {
  await page.goto('/tabset/closable-interactions');
});

test('dismissing keeps the selected tab; confirming its closure selects the next tab @non-legacy', async ({
  page,
  ModalPO,
  TabSetPO
}) => {
  const tabs = TabSetPO.get();
  const confirmation = page.getByRole('dialog', { name: 'Close Confirmation?' });

  await expect(tabs.tablist.getByRole('tab')).toHaveCount(4);
  await tabs.expectSelected('Confirmation');
  await tabs.tab('Confirmation').locator('.df-tabset-close').click();
  await expect(confirmation).toBeVisible();
  await expect(confirmation).toContainText('Are you sure you want to close the Confirmation tab?');
  await tabs.expectSelected('Confirmation');

  await ModalPO.get().closeButton.click();
  await expect(confirmation).toBeHidden();
  await expect(tabs.tablist.getByRole('tab')).toHaveCount(4);
  await tabs.expectSelected('Confirmation');

  await tabs.tab('Confirmation').focus();
  await page.keyboard.press('Delete');
  await expect(confirmation).toBeVisible();
  await confirmation.getByRole('button', { name: 'Close tab' }).click();
  await expect(confirmation).toBeHidden();
  await expect(tabs.tab('Confirmation')).toHaveCount(0);
  await expect(tabs.tablist.getByRole('tab')).toHaveCount(3);
  await tabs.expectSelected('One');
  await expect(tabs.tab('One')).toHaveJSProperty('tabIndex', 0);
});

test('keyboard confirmation returns focus to the next tab after removing the selected tab @non-legacy', async ({
  page,
  TabSetPO,
  expectFocusVisible
}) => {
  const tabs = TabSetPO.get();
  const confirmation = page.getByRole('dialog', { name: 'Close Confirmation?' });
  await page.keyboard.press('Tab');
  await expect(tabs.tab('Confirmation')).toBeFocused();

  await page.keyboard.press('Delete');
  await expect(confirmation).toBeVisible();
  await page.keyboard.press('Tab');
  await expect(confirmation.getByRole('button', { name: 'Close tab' })).toBeFocused();
  await page.keyboard.press('Enter');

  await expect(confirmation).toBeHidden();
  await expect(tabs.tab('Confirmation')).toHaveCount(0);
  await tabs.expectSelected('One');
  await expect(tabs.tab('One')).toBeFocused();
  await expectFocusVisible(tabs.tab('One'), true);
});

test('other tabs close directly without changing selection or focus @non-legacy', async ({ page, TabSetPO }) => {
  const tabs = TabSetPO.get();
  await tabs.select('Two');
  await tabs.expectSelected('Two');
  await expect(tabs.tab('Two')).toBeFocused();

  await tabs.tab('Three').locator('.df-tabset-close').click();
  await expect(tabs.tab('Three')).toHaveCount(0);
  await tabs.tab('One').locator('.df-tabset-close').click();
  await expect(tabs.tab('One')).toHaveCount(0);

  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(tabs.tablist.getByRole('tab')).toHaveCount(2);
  await tabs.expectSelected('Two');
  await expect(tabs.tab('Two')).toBeFocused();
});

test('deleting a focused unselected tab visibly focuses the next tab @non-legacy', async ({
  page,
  TabSetPO,
  expectFocusVisible
}) => {
  const tabs = TabSetPO.get();
  await page.keyboard.press('Tab');
  await expect(tabs.tab('Confirmation')).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowRight');
  await expect(tabs.tab('Two')).toBeFocused();
  await expectFocusVisible(tabs.tab('Two'), true);
  await tabs.expectSelected('Confirmation');

  await page.keyboard.press('Delete');

  await expect(tabs.tab('Two')).toHaveCount(0);
  await expect(tabs.tab('Three')).toBeFocused();
  await expectFocusVisible(tabs.tab('Three'), true);
  await expect(tabs.tab('Three')).toHaveJSProperty('tabIndex', 0);
  await tabs.expectSelected('Confirmation');
});

test('removing a focused tab skips the disabled next tab @non-legacy', async ({
  page,
  TabSetPO,
  expectFocusVisible
}) => {
  const tabs = TabSetPO.get();
  await page.getByRole('combobox', { name: 'Disabled tab' }).selectOption('two');
  await expect(tabs.tab('Two')).toBeDisabled();
  await tabs.tab('Confirmation').focus();
  await page.keyboard.press('ArrowRight');
  await expect(tabs.tab('One')).toBeFocused();

  await page.keyboard.press('Delete');

  await expect(tabs.tab('One')).toHaveCount(0);
  await expect(tabs.tab('Three')).toBeFocused();
  await expectFocusVisible(tabs.tab('Three'), true);
  await tabs.expectSelected('Confirmation');
});

test('removing a focused tab falls back when the next tab is disabled @non-legacy', async ({
  page,
  TabSetPO,
  expectFocusVisible
}) => {
  const tabs = TabSetPO.get();
  await page.getByRole('combobox', { name: 'Disabled tab' }).selectOption('three');
  await expect(tabs.tab('Three')).toBeDisabled();
  await tabs.tab('Confirmation').focus();
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowRight');
  await expect(tabs.tab('Two')).toBeFocused();

  await page.keyboard.press('Delete');

  await expect(tabs.tab('Two')).toHaveCount(0);
  await expect(tabs.tab('One')).toBeFocused();
  await expectFocusVisible(tabs.tab('One'), true);
  await tabs.expectSelected('Confirmation');
});

test('deleting the last focused tab visibly focuses the previous tab @non-legacy', async ({
  page,
  TabSetPO,
  expectFocusVisible
}) => {
  const tabs = TabSetPO.get();
  await page.keyboard.press('Tab');
  await page.keyboard.press('ArrowLeft');
  await expect(tabs.tab('Three')).toBeFocused();
  await tabs.expectSelected('Confirmation');

  await page.keyboard.press('Delete');

  await expect(tabs.tab('Three')).toHaveCount(0);
  await expect(tabs.tab('Two')).toBeFocused();
  await expectFocusVisible(tabs.tab('Two'), true);
  await tabs.expectSelected('Confirmation');
});
