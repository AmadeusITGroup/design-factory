import { expect } from '@playwright/test';
import { test } from '../../test';

test('Clicking an enabled item closes the menu @non-legacy', async ({ page, DropdownPO }) => {
  const dropdown = DropdownPO.get();
  await page.goto('/dropdown/basic');

  await dropdown.open();

  // item(1) is the enabled "Button not active with a long text"
  await dropdown.item(1).click();
  await expect(dropdown.menu).toBeHidden();
});

test('Clicking outside closes the menu after opening with a mouse @non-legacy', async ({ page, DropdownPO }) => {
  const dropdown = DropdownPO.get();
  await page.goto('/dropdown/basic');

  await dropdown.open();

  await page.getByRole('button', { name: 'After' }).click();
  await expect(dropdown.menu).toBeHidden();
});

test('Clicking a disabled item keeps the menu open @non-legacy', async ({ page, DropdownPO }) => {
  const dropdown = DropdownPO.get();
  await page.goto('/dropdown/basic');

  await dropdown.open();

  // item(2) is the disabled link; clicking it must not close the menu
  await dropdown.item(2).click({ force: true });
  await expect(dropdown.menu).toBeVisible();
});

test('Clicking a separator keeps the menu open @non-legacy', async ({ page, DropdownPO }) => {
  const dropdown = DropdownPO.get();
  await page.goto('/dropdown/basic');

  await dropdown.open();

  // Clicking a non-item region (the separator) must not close the menu
  await dropdown.menu.locator('.df-separator').click();
  await expect(dropdown.menu).toBeVisible();
});

test('Activating an item with Enter closes the menu @non-legacy', async ({ page, DropdownPO }) => {
  const dropdown = DropdownPO.get();
  await page.goto('/dropdown/basic');

  await dropdown.openWithKeyboard();

  // Move focus to the enabled button item, then activate it
  await page.keyboard.press('ArrowDown');
  await expect(dropdown.focusedItem).toHaveText('Button not active with a long text');

  await page.keyboard.press('Enter');
  await expect(dropdown.menu).toBeHidden();
});
