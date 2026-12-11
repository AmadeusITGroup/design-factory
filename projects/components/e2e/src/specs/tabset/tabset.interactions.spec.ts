import { expect } from '@playwright/test';
import { test } from '../../test';

test.beforeEach(async ({ setView, page }) => {
  await setView({ media: 'xs' });
  await page.goto('/tabset/interactions');
});

test('pointer selection and disabled tab', async ({ TabSetPO }) => {
  const tabs = TabSetPO.get();
  await tabs.expectSelected('Summary');
  await expect(tabs.tab('Summary')).not.toBeFocused();
  await expect(tabs.tab('History')).toBeDisabled();
  await tabs.tab('History').click({ force: true });
  await tabs.expectSelected('Summary');
  await tabs.select('Details');
  await tabs.expectSelected('Details');
});

test('arrows skip disabled tabs and wrap without selecting; Enter and Space select', async ({ page, TabSetPO }) => {
  const tabs = TabSetPO.get();
  await page.getByTestId('before').click();
  await page.keyboard.press('Tab');
  await expect(tabs.tab('Summary')).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(tabs.tab('Details')).toBeFocused();
  await tabs.expectSelected('Summary');
  await page.keyboard.press('ArrowRight');
  await expect(tabs.tab('More')).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(tabs.tab('Summary')).toBeFocused();
  await page.keyboard.press('ArrowLeft');
  await expect(tabs.tab('More')).toBeFocused();
  await page.keyboard.press('ArrowLeft');
  await expect(tabs.tab('Details')).toBeFocused();
  await page.keyboard.press('Enter');
  await tabs.expectSelected('Details');
  await page.keyboard.press('Home');
  await expect(tabs.tab('Summary')).toBeFocused();
  await tabs.expectSelected('Details');
  await page.keyboard.press('Space');
  await tabs.expectSelected('Summary');
  await page.keyboard.press('End');
  await expect(tabs.tab('More')).toBeFocused();
  await tabs.expectSelected('Summary');
});

test('Tab leaves the strip and re-enters at the selected tab', async ({ page, TabSetPO }) => {
  const tabs = TabSetPO.get();
  await page.getByTestId('before').click();
  await page.keyboard.press('Tab');
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('Tab');
  await expect(page.getByTestId('after')).toBeFocused();
  // Wait until the selected tab is tabbable again before pressing Shift+Tab to return to it.
  await expect(tabs.tab('Summary')).toHaveJSProperty('tabIndex', 0);
  await page.keyboard.press('Shift+Tab');
  await expect(tabs.tab('Summary')).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(page.getByTestId('before')).toBeFocused();

  await tabs.select('Details');
  await tabs.expectSelected('Details');
  await expect(tabs.tab('Details')).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('textbox', { name: 'Note' })).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.getByTestId('after')).toBeFocused();
});

test('Up and Down leave focus and selection unchanged @non-legacy', async ({ page, TabSetPO }) => {
  const tabs = TabSetPO.get();
  await page.getByTestId('before').click();
  await page.keyboard.press('Tab');
  for (const key of ['ArrowUp', 'ArrowDown']) {
    await page.keyboard.press(key);
    await expect(tabs.tab('Summary')).toBeFocused();
    await tabs.expectSelected('Summary');
  }
});

test('RTL reverses horizontal navigation @non-legacy', async ({ page, setView, TabSetPO }) => {
  await setView({ media: 'xs', rtl: true });
  await page.goto('/tabset/interactions');
  const tabs = TabSetPO.get();
  await tabs.tab('Summary').focus();
  // Three enabled tabs distinguish direction from wrapping over a disabled tab.
  await page.keyboard.press('ArrowLeft');
  await expect(tabs.tab('Details')).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(tabs.tab('Summary')).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(tabs.tab('More')).toBeFocused();
  await page.keyboard.press('Home');
  await expect(tabs.tab('Summary')).toBeFocused();
  await page.keyboard.press('End');
  await expect(tabs.tab('More')).toBeFocused();
  await tabs.expectSelected('Summary');
});

test('the close control requests closing without selecting or focusing the tab @non-legacy', async ({
  page,
  TabSetPO
}) => {
  const tabs = TabSetPO.get();
  const requests = page.getByTestId('close-requests');
  await page.getByTestId('before').focus();

  await tabs.tab('Details').locator('.df-tabset-close').click();
  await expect(requests).toHaveText('details');
  await tabs.expectSelected('Summary');
  await expect(page.getByTestId('before')).toBeFocused();

  await tabs.tab('Summary').locator('.df-tabset-close').click();
  await expect(requests).toHaveText('details,summary');
  await tabs.expectSelected('Summary');

  await tabs.tab('History').locator('.df-tabset-close').click({ force: true });
  await expect(requests).toHaveText('details,summary');

  await tabs.select('Details');
  await tabs.expectSelected('Details');
  await expect(requests).toHaveText('details,summary');
});

test('Delete requests closing the focused closable tab @non-legacy', async ({ page, TabSetPO }) => {
  const tabs = TabSetPO.get();
  const requests = page.getByTestId('close-requests');

  await page.getByTestId('before').focus();
  await page.keyboard.press('Tab');
  await page.keyboard.press('ArrowRight');
  await expect(tabs.tab('Details')).toBeFocused();
  await page.keyboard.press('Delete');
  await expect(requests).toHaveText('details');
  await expect(tabs.tab('Details')).toBeFocused();
  await tabs.expectSelected('Summary');

  await page.keyboard.press('End');
  await expect(tabs.tab('More')).toBeFocused();
  await page.keyboard.press('Delete');
  await expect(requests).toHaveText('details');
});

test('closable tabs are accessible @non-legacy', async ({ axe }) => {
  await axe();
});
