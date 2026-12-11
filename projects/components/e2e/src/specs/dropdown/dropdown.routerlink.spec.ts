import { expect } from '@playwright/test';
import { test } from '../../test';

test('routerLink item navigates @non-legacy', async ({ page, DropdownPO }) => {
  const dropdown = DropdownPO.get();
  await page.goto('/dropdown/routerlink');

  await dropdown.open();

  const currentUrl = page.url();
  await page.locator('#router-link').click();
  await expect(page).not.toHaveURL(currentUrl);
  await expect(page).toHaveURL(/\/button\/basic/);
});

test('disabled routerLink item does not navigate @non-legacy', async ({ page, DropdownPO }) => {
  const dropdown = DropdownPO.get();
  await page.goto('/dropdown/routerlink');

  await dropdown.open();

  const disabledLink = page.locator('#router-link-disabled');
  await expect(disabledLink).toHaveAttribute('tabindex', '-1');

  const currentUrl = page.url();
  await disabledLink.click({ force: true });
  await expect(page).toHaveURL(currentUrl);
});
