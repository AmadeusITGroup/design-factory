import { expect } from '@playwright/test';
import { test } from '../../test';

test.beforeEach(async ({ page, setView }) => {
  await setView({ media: 'xs' });
  await page.goto('/tabset/can-select');
});

test('click waits for the guard to allow or deny selection', async ({ page, TabSetPO }) => {
  const tabs = TabSetPO.get();
  const prompt = page.getByText('Switch from summary to details?');

  await tabs.select('Details');
  await expect(prompt).toBeVisible();
  await tabs.expectSelected('Summary');
  await page.getByRole('button', { name: 'Stay' }).click();
  await expect(prompt).toBeHidden();
  await tabs.expectSelected('Summary');

  await tabs.select('Details');
  await expect(prompt).toBeVisible();
  await tabs.expectSelected('Summary');
  await page.getByRole('button', { name: 'Allow' }).click();
  await expect(prompt).toBeHidden();
  await tabs.expectSelected('Details');
});

test('keyboard focus moves freely; Enter and Space request guarded selection', async ({ page, TabSetPO }) => {
  const tabs = TabSetPO.get();
  const prompt = page.getByText('Switch from summary to details?');

  await tabs.tab('Summary').focus();
  await page.keyboard.press('ArrowRight');
  await expect(tabs.tab('Details')).toBeFocused();
  await expect(prompt).toBeHidden();
  await tabs.expectSelected('Summary');

  await page.keyboard.press('Enter');
  await expect(prompt).toBeVisible();
  await tabs.expectSelected('Summary');
  await page.getByRole('button', { name: 'Stay' }).click();
  await tabs.expectSelected('Summary');

  await tabs.tab('Details').focus();
  await page.keyboard.press('Space');
  await expect(prompt).toBeVisible();
  await tabs.expectSelected('Summary');
  await page.getByRole('button', { name: 'Allow' }).click();
  await tabs.expectSelected('Details');
});
