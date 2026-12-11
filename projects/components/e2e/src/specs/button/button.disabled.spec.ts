import { expect } from '@playwright/test';
import { test } from '../../test';

test('disabled screenshots', async ({ page, snapshot, setView }) => {
  await setView({ media: 'sm' });
  await page.goto('/button/disabled');

  const ids = [
    'text-disabled',
    'with-icon-disabled',
    'icon-only-disabled',
    'transparent-disabled',
    'links-disabled',
    'mirror-disabled',
    'mirror-transparent-disabled'
  ] as const;
  for (const id of ids) {
    await snapshot.expect({ target: page.locator(`#${id}`), suffix: id });
  }
});

test('disabled controls are skipped in tab order', async ({ page, setView }) => {
  await setView({ media: 'sm' });
  await page.goto('/button/disabled');

  const beforeButton = page.locator('#before button');
  const afterButton = page.locator('#after button');

  await beforeButton.click();
  await expect(beforeButton).toBeFocused();

  await page.keyboard.press('Tab');
  await expect(afterButton).toBeFocused();
});

test('disabled links are not activated', async ({ page, setView }) => {
  await setView({ media: 'sm' });
  await page.goto('/button/disabled');

  const link = page.locator('#links-disabled a', { hasText: 'Outline' });
  const currentUrl = page.url();

  await link.click({ force: true });
  await expect(page).toHaveURL(currentUrl);

  await link.focus();
  await expect(link).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(currentUrl);

  await page.keyboard.press('Space');
  await expect(page).toHaveURL(currentUrl);
});

test('disabled router links are not activated @non-legacy', async ({ page, setView }) => {
  await setView({ media: 'sm' });
  await page.goto('/button/disabled');

  const routerLink = page.locator('#router-link-disabled');
  const currentUrl = page.url();

  await routerLink.click({ force: true });
  await expect(page).toHaveURL(currentUrl);
});

test('disabled axe and a11y snapshot', async ({ page, axe, snapshot, setView }) => {
  await setView({ media: 'sm' });
  await page.goto('/button/disabled');
  await axe();
  await setView({ media: 'sm', theme: 'dark' });
  await axe();
  await snapshot.expectA11y(page.locator('.demo-grid'));
});
