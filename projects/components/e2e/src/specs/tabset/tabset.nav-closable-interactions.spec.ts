import { expect } from '@playwright/test';
import { test } from '../../test';

test.beforeEach(async ({ page }) => {
  await page.goto('/tabset/nav-closable-interactions');
});

test('deleting a focused routed link skips the disabled following link @non-legacy', async ({
  page,
  TabSetNavPO,
  expectFocusVisible
}) => {
  const tabs = TabSetNavPO.get();
  const initialURL = page.url();
  await tabs.expectCurrent('Summary');
  await page.keyboard.press('Tab');
  await expect(tabs.link('Summary')).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(tabs.link('Details')).toBeFocused();
  await expect(tabs.link('History')).toBeDisabled();

  await page.keyboard.press('Delete');

  await expect(tabs.link('Details')).toHaveCount(0);
  await expect(tabs.link('History')).not.toBeFocused();
  await expect(tabs.link('More')).toBeFocused();
  await expectFocusVisible(tabs.link('More'), true);
  await tabs.expectCurrent('Summary');
  await expect(page).toHaveURL(initialURL);
});

test('deleting the last focused routed link focuses the previous link @non-legacy', async ({ page, TabSetNavPO }) => {
  const tabs = TabSetNavPO.get();
  const initialURL = page.url();
  await page.keyboard.press('Tab');
  await page.keyboard.press('ArrowLeft');
  await expect(tabs.link('More')).toBeFocused();
  await expect(tabs.link('History')).toBeDisabled();

  await page.keyboard.press('Delete');

  await expect(tabs.link('More')).toHaveCount(0);
  await expect(tabs.link('History')).not.toBeFocused();
  await expect(tabs.link('Details')).toBeFocused();
  await tabs.expectCurrent('Summary');
  await expect(page).toHaveURL(initialURL);
});

test('closing the active routed link navigates before removing it and restores focus @non-legacy', async ({
  page,
  TabSetNavPO,
  expectFocusVisible
}) => {
  const tabs = TabSetNavPO.get();
  await tabs.navigate('Details');
  await tabs.expectCurrent('Details');
  await tabs.link('Details').focus();

  await page.keyboard.press('Delete');

  await expect(tabs.link('Details')).toHaveCount(0);
  await expect(page).toHaveURL(/\/tabset\/nav-closable-interactions\/summary(?:\?|$)/);
  await tabs.expectCurrent('Summary');
  await expect(tabs.link('More')).toBeFocused();
  await expectFocusVisible(tabs.link('More'), true);
});

test('closing an unfocused routed link preserves focus and navigation @non-legacy', async ({ page, TabSetNavPO }) => {
  const tabs = TabSetNavPO.get();
  const initialURL = page.url();
  await page.keyboard.press('Tab');
  await expect(tabs.link('Summary')).toBeFocused();

  await tabs.link('Details').locator('.df-tabset-close').click();

  await expect(tabs.link('Details')).toHaveCount(0);
  await expect(tabs.link('Summary')).toBeFocused();
  await tabs.expectCurrent('Summary');
  await expect(page).toHaveURL(initialURL);
});
