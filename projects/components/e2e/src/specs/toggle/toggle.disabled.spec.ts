import { expect } from '@playwright/test';
import { test } from '../../test';

test('disabled screenshots @legacy', async ({ page, snapshot, setView }) => {
  for (const theme of ['light', 'dark'] as const) {
    await setView({ media: 'xs', theme });
    await page.goto('/toggle/disabled');
    await snapshot.expect({ target: page.locator('#shared-disabled') });
  }
});

test('disabled toggles are skipped in tab order @legacy', async ({ page, setView }) => {
  await setView({ media: 'xs' });
  await page.goto('/toggle/disabled');

  const before = page.locator('#before');
  const after = page.locator('#after');

  await before.focus();
  await expect(before).toBeFocused();

  await page.keyboard.press('Tab');
  await expect(after).toBeFocused();
});

test('disabled axe and a11y snapshot @legacy', async ({ page, axe, snapshot, setView }) => {
  await setView({ media: 'xs' });
  await page.goto('/toggle/disabled');
  await axe();
  await setView({ media: 'xs', theme: 'dark' });
  await axe();
  await snapshot.expectA11y(page.locator('#shared-disabled'));
});

test('disabled screenshots @non-legacy', async ({ page, snapshot, setView }) => {
  for (const theme of ['light', 'dark'] as const) {
    await setView({ media: 'xs', theme });
    await page.goto('/toggle/disabled');
    await snapshot.expect({ target: page.locator('#shared-disabled') });
  }
});

test('disabled toggles are skipped in tab order @non-legacy', async ({ page, setView }) => {
  await setView({ media: 'xs' });
  await page.goto('/toggle/disabled');

  const before = page.locator('#before');
  const after = page.locator('#after');

  await before.focus();
  await expect(before).toBeFocused();

  await page.keyboard.press('Tab');
  await expect(after).toBeFocused();
});

test('disabled axe and a11y snapshot @non-legacy', async ({ page, axe, snapshot, setView }) => {
  await setView({ media: 'xs' });
  await page.goto('/toggle/disabled');
  await axe({ selector: '#shared-disabled' });
  await setView({ media: 'xs', theme: 'dark' });
  await axe({ selector: '#shared-disabled' });
  await snapshot.expectA11y(page.locator('#shared-disabled'));
});
