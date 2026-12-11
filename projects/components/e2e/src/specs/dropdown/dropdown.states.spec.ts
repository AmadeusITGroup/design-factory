import { expect, Locator } from '@playwright/test';
import { test } from '../../test';

const themes = ['light', 'dark'] as const;
const states = ['hover', 'focus', 'focus:hover', 'active'] as const;

// Custom focus functions for dropdown items to avoid closing the dropdown (avoids tab/shift+tab)

const focusTarget0 = async (target: Locator) => {
  await target.focus();
  // down then up works unless this is the last item
  await target.page().keyboard.press('ArrowDown');
  await target.page().keyboard.press('ArrowUp');
};

const focusTarget1 = async (target: Locator) => {
  await target.focus();
  // up then down works unless this is the first item
  await target.page().keyboard.press('ArrowUp');
  await target.page().keyboard.press('ArrowDown');
};

test('item states', async ({ snapshot, page, setView, DropdownPO, legacy }) => {
  const dropdown = DropdownPO.get();
  await page.goto('/dropdown/basic');

  for (const theme of themes) {
    await setView({ theme });

    for (const state of states) {
      await page.locator('#btn-open').click();
      await expect(dropdown.menu).toBeVisible();
      await snapshot.expectForStates(dropdown.item(1), [state], {
        target: dropdown.menu,
        focusTarget: legacy ? undefined : focusTarget1
      });
      await page.locator('#btn-close').click();
      await expect(dropdown.menu).toBeHidden();
    }

    for (const state of states) {
      await page.locator('#btn-open').click();
      await expect(dropdown.menu).toBeVisible();
      await snapshot.expectForStates(dropdown.item(0), [state], {
        target: dropdown.menu,
        suffix: 'activeItem',
        focusTarget: legacy ? undefined : focusTarget0
      });
      await page.locator('#btn-close').click();
      await expect(dropdown.menu).toBeHidden();
    }
  }
});
