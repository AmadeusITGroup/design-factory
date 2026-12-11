import { expect } from '@playwright/test';
import { test } from '../../test';

test('selectable screenshots @legacy', async ({ page, snapshot, setView }) => {
  for (const theme of ['light', 'dark'] as const) {
    await setView({ theme });
    await page.goto('/card/selectable');
    await snapshot.expect({ target: page.locator('#card-selectable') });
  }
});

test('selectable pointer and keyboard selection @legacy', async ({ page }) => {
  await page.goto('/card/selectable');
  const [first, second] = [page.locator('.card').nth(0), page.locator('.card').nth(1)];

  await second.click();
  await expect(second.getByRole('checkbox')).toBeChecked();
  await expect(second).toBeFocused();

  // The inner checkbox is removed from the tab order, so focus moves from card to card.
  await page.keyboard.press('Shift+Tab');
  await expect(first).toBeFocused();

  await page.keyboard.press('Space');
  await expect(first.getByRole('checkbox')).not.toBeChecked();
  await page.keyboard.press('Enter');
  await expect(first.getByRole('checkbox')).toBeChecked();
  await expect(first).toBeFocused();
});

test('selectable axe and a11y snapshot @legacy', async ({ page, axe, snapshot, setView }) => {
  await page.goto('/card/selectable');
  await axe();
  await setView({ theme: 'dark' });
  await axe();
  await snapshot.expectA11y();
});
