import { expect } from '@playwright/test';
import { test } from '../../test';

const legacyFirstBadgeByGroup = [
  { id: 'badge-outline-success', suffix: 'outline' },
  { id: 'badge-icon-info', suffix: 'icon' },
  { id: 'badge-icon-mixed-warning', suffix: 'icon-mixed' },
  { id: 'badge-dot-success', suffix: 'dot' }
] as const;

test('axe and a11y snapshot @legacy', async ({ page, axe, snapshot, setView }) => {
  await page.goto('/badge/basic?surface=default');

  for (const { id, suffix } of legacyFirstBadgeByGroup) {
    await snapshot.expectA11y(page.locator(`#${id}`), { suffix });
  }
  await axe();

  await setView({ theme: 'dark' });
  await axe();
});

const nonLegacyFirstBadgeByGroup = [
  { id: 'df-badge-solid-success', suffix: 'solid' },
  { id: 'df-badge-dot-success', suffix: 'dot' }
] as const;

test('axe and a11y snapshot @non-legacy', async ({ page, axe, snapshot, setView }) => {
  await page.goto('/badge/basic?surface=default');

  for (const { id, suffix } of nonLegacyFirstBadgeByGroup) {
    await snapshot.expectA11y(page.locator(`#${id}`), { suffix });
  }
  await axe();

  await setView({ theme: 'dark' });
  await axe();
});

test('badge host has no role or tabindex @non-legacy', async ({ page }) => {
  await page.goto('/badge/basic');

  const badge = page.locator('#df-badge-solid-success .df-badge');
  await expect(badge).not.toHaveAttribute('role');
  await expect(badge).not.toHaveAttribute('tabindex');
});
