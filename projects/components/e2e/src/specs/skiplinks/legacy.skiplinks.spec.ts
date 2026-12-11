import { expect } from '@playwright/test';
import { test } from '../../test';

for (const theme of ['light', 'dark'] as const) {
  test(`focused skip link (${theme}) @legacy`, async ({ page, snapshot, setView }) => {
    await setView({ theme });
    await page.goto('/skiplinks/basic');
    const target = page.locator('.df-skip-links-wrap');
    const link = target.getByRole('link', { name: 'Skip to Main Content' });
    await link.focus();
    await expect(link).toBeVisible();
    await expect(link).toBeFocused();
    await snapshot.expect({ crop: { target, padding: 8 } });
  });
}

test('basic axe @legacy', async ({ page, axe, setView }) => {
  await page.goto('/skiplinks/basic');
  await expect(page.getByRole('link', { name: 'Skip to Main Content' })).toBeFocused();
  const selector = 'e2e-skip-links-basic';
  await axe({ selector });
  await setView({ theme: 'dark' });
  await axe({ selector });
});
