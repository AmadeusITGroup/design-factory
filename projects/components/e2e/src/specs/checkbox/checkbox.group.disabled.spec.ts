import { expect } from '@playwright/test';
import { test } from '../../test';

test('disabled group screenshots @non-legacy', async ({ page, snapshot, setView }) => {
  for (const theme of ['light', 'dark'] as const) {
    await setView({ media: 'xs', theme });
    await page.goto('/checkbox/group/disabled');
    await snapshot.expect({ target: page.locator('#group-disabled'), padding: 5 });
  }

  await setView({ media: 'xs', theme: 'light', rtl: true });
  await page.goto('/checkbox/group/disabled');
  await snapshot.expect({ target: page.locator('#group-disabled'), padding: 5 });
});

test('disabled group applies full inherited disabled styling to direct and nested checkboxes @non-legacy', async ({
  page,
  setView
}) => {
  await setView({ media: 'xs' });
  await page.goto('/checkbox/group/disabled');

  const directHost = page.locator('#group-disabled-simple .df-checkbox').first();
  const nestedHost = page.locator('#group-disabled-parent .df-nested-checkboxes .df-checkbox').first();

  await expect(directHost.locator('input')).toBeDisabled();
  await expect(nestedHost.locator('input')).toBeDisabled();
  await expect(directHost).toHaveCSS('cursor', 'not-allowed');
  await expect(nestedHost).toHaveCSS('cursor', 'not-allowed');
  await expect(directHost.locator('.df-checkbox-content')).toHaveCSS('cursor', 'not-allowed');
  await expect(nestedHost.locator('.df-checkbox-content')).toHaveCSS('cursor', 'not-allowed');
});

test('disabled group axe and a11y snapshot @non-legacy', async ({ page, axe, snapshot, setView }) => {
  const target = page.locator('#group-disabled');
  await setView({ media: 'xs' });
  await page.goto('/checkbox/group/disabled');
  await axe({ selector: '#group-disabled' });
  await setView({ media: 'xs', theme: 'dark' });
  await axe({ selector: '#group-disabled' });
  await snapshot.expectA11y(target);
});
