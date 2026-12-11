import { expect } from '@playwright/test';
import { test } from '../../test';

test.beforeEach(async ({ page, setView }) => {
  await setView({ media: 'xs' });
  await page.goto('/tabset/nav-interactions');
});

test('disabled tabs block pointer and keyboard activation @non-legacy', async ({ page, TabSetNavPO }) => {
  const tabs = TabSetNavPO.get();
  await expect(tabs.link('History')).toBeDisabled();
  await tabs.link('History').click({ force: true });
  await tabs.link('History').focus();
  await page.keyboard.press('Enter');
  await page.keyboard.press('Space');
  await tabs.expectCurrent('Summary');
});

test('arrows skip disabled tabs and wrap; Enter and Space activate manually @non-legacy', async ({
  page,
  TabSetNavPO
}) => {
  const tabs = TabSetNavPO.get();
  await page.getByTestId('before').click();
  await page.keyboard.press('Tab');
  await expect(tabs.link('Summary')).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(tabs.link('Details')).toBeFocused();
  await tabs.expectCurrent('Summary');
  await page.keyboard.press('ArrowRight');
  await expect(tabs.link('More')).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(tabs.link('Summary')).toBeFocused();
  await page.keyboard.press('ArrowLeft');
  await expect(tabs.link('More')).toBeFocused();
  await page.keyboard.press('Home');
  await expect(tabs.link('Summary')).toBeFocused();
  await page.keyboard.press('End');
  await expect(tabs.link('More')).toBeFocused();
  await tabs.expectCurrent('Summary');
  await page.keyboard.press('Enter');
  await tabs.expectCurrent('More');
  await expect(page.getByRole('tabpanel', { name: 'More' })).toHaveText('Unlisted record.');
  await page.keyboard.press('Home');
  await page.keyboard.down('Space');
  await tabs.expectCurrent('More');
  await page.keyboard.up('Space');
  await tabs.expectCurrent('Summary');
  for (const key of ['ArrowUp', 'ArrowDown']) {
    await page.keyboard.press(key);
    await expect(tabs.link('Summary')).toBeFocused();
  }
});

test('Tab leaves each strip and re-enters at its selected tab, including nested tabs @non-legacy', async ({
  page,
  TabSetNavPO
}) => {
  const tabs = TabSetNavPO.get();
  await page.getByTestId('before').click();
  await page.keyboard.press('Tab');
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('Tab');
  await expect(page.getByTestId('after')).toBeFocused();
  // Wait until the selected tab is tabbable again before pressing Shift+Tab to return to it.
  await expect(tabs.link('Summary')).toHaveJSProperty('tabIndex', 0);
  await page.keyboard.press('Shift+Tab');
  await expect(tabs.link('Summary')).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(page.getByTestId('before')).toBeFocused();

  await tabs.navigate('Details');
  await tabs.expectCurrent('Details');
  await page.keyboard.press('Tab');
  const nested = TabSetNavPO.get(1);
  await expect(nested.link('Notes')).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(nested.link('Activity')).toBeFocused();
  await nested.expectCurrent('Notes');
  await tabs.expectCurrent('Details');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('textbox', { name: 'Note' })).toBeFocused();
  await expect(nested.link('Notes')).toHaveJSProperty('tabIndex', 0);
  await page.keyboard.press('Shift+Tab');
  await expect(nested.link('Notes')).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('textbox', { name: 'Note' })).toBeFocused();
  await page.keyboard.press('ArrowLeft');
  await expect(page.getByRole('textbox', { name: 'Note' })).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.getByTestId('after')).toBeFocused();
});

test('RTL reverses horizontal navigation without changing selection @non-legacy', async ({
  page,
  setView,
  TabSetNavPO
}) => {
  await setView({ media: 'xs', rtl: true });
  await page.goto('/tabset/nav-interactions');
  const tabs = TabSetNavPO.get();
  await tabs.link('Summary').focus();
  await page.keyboard.press('ArrowLeft');
  await expect(tabs.link('Details')).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(tabs.link('Summary')).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(tabs.link('More')).toBeFocused();
  await page.keyboard.press('Home');
  await expect(tabs.link('Summary')).toBeFocused();
  await page.keyboard.press('End');
  await expect(tabs.link('More')).toBeFocused();
  await tabs.expectCurrent('Summary');
});

test('hiding the tab strip preserves edited routed content @non-legacy', async ({ page, TabSetNavPO, axe }) => {
  const tabs = TabSetNavPO.get();
  await tabs.navigate('Details');
  const note = page.getByRole('textbox', { name: 'Note' });
  await note.fill('Unsaved note');

  await page.getByRole('button', { name: 'Hide tabs' }).click();
  await expect(page.getByRole('tablist', { name: 'Record', exact: true })).toBeHidden();
  await expect(note).toHaveValue('Unsaved note');
  await note.fill('Edited with tabs hidden');
  await axe();

  await page.getByRole('button', { name: 'Show tabs' }).click();
  await tabs.expectCurrent('Details');
  await expect(note).toHaveValue('Edited with tabs hidden');
  await axe();
});

test('the close control requests closing without navigating or focusing the link @non-legacy', async ({
  page,
  TabSetNavPO
}) => {
  const tabs = TabSetNavPO.get();
  const requests = page.getByTestId('close-requests');
  const initialURL = page.url();
  await page.getByTestId('before').focus();

  await tabs.link('Details').locator('.df-tabset-close').click();
  await expect(requests).toHaveText('details');
  await tabs.expectCurrent('Summary');
  await expect(page).toHaveURL(initialURL);
  await expect(page.getByTestId('before')).toBeFocused();

  await tabs.link('Summary').locator('.df-tabset-close').click();
  await expect(requests).toHaveText('details,summary');
  await tabs.expectCurrent('Summary');
  await expect(page).toHaveURL(initialURL);

  await tabs.link('History').locator('.df-tabset-close').click({ force: true });
  await expect(requests).toHaveText('details,summary');

  await tabs.navigate('Details');
  await tabs.expectCurrent('Details');
  await expect(requests).toHaveText('details,summary');
});

test('Delete requests closing the focused closable link without navigating @non-legacy', async ({
  page,
  TabSetNavPO
}) => {
  const tabs = TabSetNavPO.get();
  const requests = page.getByTestId('close-requests');
  const initialURL = page.url();

  await page.getByTestId('before').focus();
  await page.keyboard.press('Tab');
  await page.keyboard.press('ArrowRight');
  await expect(tabs.link('Details')).toBeFocused();
  await page.keyboard.press('Delete');
  await expect(requests).toHaveText('details');
  await expect(tabs.link('Details')).toBeFocused();
  await tabs.expectCurrent('Summary');
  await expect(page).toHaveURL(initialURL);

  await page.keyboard.press('End');
  await expect(tabs.link('More')).toBeFocused();
  await page.keyboard.press('Delete');
  await expect(requests).toHaveText('details');
});

test('closable routed tabs are accessible @non-legacy', async ({ axe }) => {
  await axe();
});
