import { expect } from '@playwright/test';
import { test } from '../../test';

const themes = ['light', 'dark'] as const;

test('tag button disabled visuals @non-legacy', async ({ page, snapshot, setView }) => {
  await page.goto('/tag-button/disabled');

  const disabledButtons = page.locator('#df-tag-button-disabled');
  for (const theme of themes) {
    await setView({ theme });
    await snapshot.expect({ target: disabledButtons, suffix: 'disabled' });
  }
});

test('disabled tag buttons are skipped in tab order and cannot be focused @non-legacy', async ({
  page,
  TagButtonPO
}) => {
  await page.goto('/tag-button/disabled');

  const basic = TagButtonPO(page.locator('#df-tag-button-disabled-basic'));

  await expect(basic.locatorRoot).toHaveAttribute('aria-disabled', 'true');

  await page.locator('#before').focus();
  await page.keyboard.press('Tab');
  await expect(page.locator('#after')).toBeFocused();

  await basic.interactiveContent.click({ force: true });
  await expect(page.locator('#tag-action-output')).toBeEmpty();
  await expect(basic.locatorRoot).not.toBeFocused();
});

test('enabled tag buttons are reachable by keyboard and support Enter/Space activation @non-legacy', async ({
  page,
  TagButtonPO
}) => {
  await page.goto('/tag-button/disabled');

  await page.locator('#toggle-disabled').click();
  const basic = TagButtonPO(page.locator('#df-tag-button-disabled-basic'));
  const output = page.locator('#tag-action-output');
  await expect(basic.locatorRoot).toHaveAttribute('tabindex', '0');

  await page.locator('#before').focus();
  await page.keyboard.press('Tab');
  await expect(basic.locatorRoot).toBeFocused();

  await page.keyboard.press('Tab');
  await expect(page.locator('#after')).toBeFocused();

  await page.keyboard.press('Shift+Tab');
  await expect(basic.locatorRoot).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(page.locator('#before')).toBeFocused();

  await basic.locatorRoot.focus();
  await page.keyboard.press('Enter');
  await expect(output).toHaveText('The primary action of the basic tag button has been triggered (1)');

  await page.keyboard.press(' ');
  await expect(output).toHaveText('The primary action of the basic tag button has been triggered (2)');

  await page.keyboard.press('Delete');
  await expect(output).toHaveText('The primary action of the basic tag button has been triggered (2)');
});

test('focus() is a no-op while disabled and focuses the tag button once enabled @non-legacy', async ({
  page,
  TagButtonPO
}) => {
  await page.goto('/tag-button/disabled');

  const basic = TagButtonPO(page.locator('#df-tag-button-disabled-basic'));
  const focusButton = page.locator('#focus-tag-button');
  await focusButton.click();
  await expect(focusButton).toBeFocused();

  await page.locator('#toggle-disabled').click();
  await focusButton.click();
  await expect(basic.locatorRoot).toBeFocused();
});
