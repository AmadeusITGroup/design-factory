import { expect } from '@playwright/test';
import { test } from '../../test';

test('Opening with keyboard focuses active item @non-legacy', async ({ page, DropdownPO }) => {
  const dropdown = DropdownPO.get();
  await page.goto('/dropdown/basic');

  await dropdown.openWithKeyboard();
  await expect(dropdown.focusedItem).toHaveText('Link active');
});

test('ArrowDown navigates through menu items @non-legacy', async ({ page, DropdownPO }) => {
  const dropdown = DropdownPO.get();
  await page.goto('/dropdown/basic');
  const keyboard = page.keyboard;

  await dropdown.openWithKeyboard();

  await keyboard.press('ArrowDown');
  await expect(dropdown.focusedItem).toHaveText('Button not active with a long text');
});

test('ArrowUp navigates backwards through menu items @non-legacy', async ({ page, DropdownPO }) => {
  const dropdown = DropdownPO.get();
  await page.goto('/dropdown/basic');

  await dropdown.openWithKeyboard();

  await page.keyboard.press('ArrowDown');
  await expect(dropdown.focusedItem).toHaveText('Button not active with a long text');

  await page.keyboard.press('ArrowUp');
  await expect(dropdown.focusedItem).toHaveText('Link active');
});

test('Home and End navigation @non-legacy', async ({ page, DropdownPO }) => {
  const dropdown = DropdownPO.get();
  await page.goto('/dropdown/basic');
  const keyboard = page.keyboard;

  await dropdown.openWithKeyboard();

  await keyboard.press('End');
  await expect(dropdown.focusedItem).toHaveText('Button not active with a long text');

  await keyboard.press('Home');
  await expect(dropdown.focusedItem).toHaveText('Link active');
});

test('Escape closes dropdown and returns focus to toggle', async ({ page, DropdownPO }) => {
  const dropdown = DropdownPO.get();
  await page.goto('/dropdown/basic');

  await dropdown.openWithKeyboard();

  await page.keyboard.press('Escape');
  await expect(dropdown.menu).toBeHidden();
  await expect(dropdown.button).toBeFocused();

  await dropdown.openWithKeyboard();

  await dropdown.button.focus();
  await page.keyboard.press('Escape');
  await expect(dropdown.menu).toBeHidden();
  await expect(dropdown.button).toBeFocused();
});

test('Escape closes the menu after opening with a mouse', async ({ page, DropdownPO }) => {
  const dropdown = DropdownPO.get();
  await page.goto('/dropdown/basic');

  await dropdown.open();

  await page.keyboard.press('Escape');
  await expect(dropdown.menu).toBeHidden();

  // It must reopen on the next click in Safari.
  await dropdown.open();
});

for (const placement of ['bottom-start', 'top-start'] as const) {
  test(`${placement}: Shift+Tab from an item goes to anchor @non-legacy`, async ({ page, DropdownPO }) => {
    const dropdown = DropdownPO.get();
    await page.goto(`/dropdown/basic?placement=${placement}`);

    await dropdown.openWithKeyboard();

    await page.keyboard.press('Shift+Tab');
    await expect(dropdown.button).toBeFocused();
    await expect(dropdown.menu).toBeVisible();
  });

  test(`${placement}: Shift+Tab from anchor exits and closes @non-legacy`, async ({ page, DropdownPO }) => {
    const dropdown = DropdownPO.get();
    await page.goto(`/dropdown/basic?placement=${placement}`);

    await dropdown.open();
    await dropdown.button.focus();

    await page.keyboard.press('Shift+Tab');
    await expect(page.locator('#btn-close')).toBeFocused();
    await expect(dropdown.menu).toBeHidden();
  });

  test(`${placement}: Tab from anchor enters menu @non-legacy`, async ({ page, expectFocusVisible, DropdownPO }) => {
    const dropdown = DropdownPO.get();
    await page.goto(`/dropdown/basic?placement=${placement}`);

    await dropdown.open();
    await dropdown.button.focus();

    await page.keyboard.press('Tab');
    await expect(dropdown.focusedItem).toHaveText('Link active');
    await expectFocusVisible(dropdown.focusedItem, true);
    await expect(dropdown.menu).toBeVisible();
  });

  test(`${placement}: Tab from an item exits and closes @non-legacy`, async ({ page, DropdownPO }) => {
    const dropdown = DropdownPO.get();
    await page.goto(`/dropdown/basic?placement=${placement}`);

    await dropdown.openWithKeyboard();

    await page.keyboard.press('Tab');
    await expect(page.locator('#btn-after')).toBeFocused();
    await expect(dropdown.menu).toBeHidden();
  });
}

for (const container of [null, 'body'] as const) {
  for (const placement of ['bottom-start', 'top-start'] as const) {
    test(`Shift+Tab from after the dropdown enters the menu (${container ?? 'inline'}, ${placement}) @non-legacy`, async ({
      page,
      DropdownPO
    }) => {
      const dropdown = DropdownPO.get();
      const query = new URLSearchParams({ placement });
      if (container) {
        query.set('container', container);
      }
      await page.goto(`/dropdown/basic?${query.toString()}`);

      await page.locator('#btn-open').click();
      await expect(dropdown.menu).toBeVisible();
      await page.locator('#btn-after').focus();
      await page.keyboard.press('Shift+Tab');

      await expect(dropdown.focusedItem).toHaveText('Button not active with a long text');
      await expect(dropdown.menu).toBeVisible();
    });
  }
}

for (const placement of ['bottom-start', 'top-start'] as const) {
  test(`body container ${placement}: repeated Tab follows the logical order @non-legacy`, async ({
    page,
    DropdownPO
  }) => {
    const dropdown = DropdownPO.get();
    await page.goto(`/dropdown/basic?placement=${placement}&container=body`);

    await page.locator('#btn-open').click();
    await expect(dropdown.menu).toBeVisible();

    await page.keyboard.press('Tab');
    await expect(page.locator('#btn-close')).toBeFocused();

    await page.keyboard.press('Tab');
    await expect(dropdown.button).toBeFocused();

    await page.keyboard.press('Tab');
    await expect(dropdown.focusedItem).toHaveText('Link active');

    await page.keyboard.press('Tab');
    await expect(page.locator('#btn-after')).toBeFocused();
    await expect(dropdown.menu).toBeHidden();
  });
}

test('ArrowDown skips disabled items @non-legacy', async ({ page, DropdownPO }) => {
  const dropdown = DropdownPO.get();
  await page.goto('/dropdown/basic');

  await dropdown.openWithKeyboard();
  await expect(dropdown.focusedItem).toHaveText('Link active');

  // Focus is on active item (item 0), move to item 1
  await page.keyboard.press('ArrowDown');
  await expect(dropdown.focusedItem).toHaveText('Button not active with a long text');

  // Items 2 and 3 are disabled; ArrowDown should stay on item 1
  await page.keyboard.press('ArrowDown');
  await expect(dropdown.focusedItem).toHaveText('Button not active with a long text');
});

test('ArrowDown on toggle when open focuses first item', async ({ page, DropdownPO }) => {
  const dropdown = DropdownPO.get();
  await page.goto('/dropdown/basic');

  await dropdown.open();

  await dropdown.button.focus();
  await page.keyboard.press('ArrowDown');
  await expect(dropdown.focusedItem).toHaveText('Link active');
});

test('ArrowUp on toggle when open focuses last focusable item @non-legacy', async ({ page, DropdownPO }) => {
  const dropdown = DropdownPO.get();
  await page.goto('/dropdown/basic');

  await dropdown.open();

  await dropdown.button.focus();
  await page.keyboard.press('ArrowUp');
  await expect(dropdown.focusedItem).toHaveText('Button not active with a long text');
});

test('Selecting an item with the keyboard returns focus-visible to the toggle @non-legacy', async ({
  page,
  expectFocusVisible,
  DropdownPO
}) => {
  const dropdown = DropdownPO.get();
  await page.goto('/dropdown/basic');

  await dropdown.openWithKeyboard();
  await page.keyboard.press('ArrowDown');
  await expect(dropdown.focusedItem).toHaveText('Button not active with a long text');

  await page.keyboard.press('Enter');
  await expect(dropdown.menu).toBeHidden();
  await expect(dropdown.button).toBeFocused();
  await expectFocusVisible(dropdown.button, true);
});
