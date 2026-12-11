import { expect } from '@playwright/test';
import { test } from '../../test';

const themeIds = [
  ['light', ['primary', 'neutral', 'danger']],
  ['dark', ['neutral']]
] as const;

test('icon-only screenshots', async ({ page, snapshot, setView }) => {
  for (const [theme, ids] of themeIds) {
    await setView({ media: 'xs', theme });
    await page.goto('/button/icon-only');

    for (const id of ids) {
      await snapshot.expect({ target: page.locator(`#${id}`), suffix: id });
    }
  }
});

test('icon-only size screenshots', async ({ page, snapshot, setView }) => {
  await setView({ media: 'xs' });
  await page.goto('/button/icon-only');
  await snapshot.expect({ target: page.locator('#sizes'), suffix: 'sizes' });
});

test('icon-only state screenshots', async ({ page, snapshot, setView }) => {
  await setView({ media: 'xs' });
  await page.goto('/button/icon-only');

  const cell = page.locator('#neutral');
  const button = cell.locator('button');
  await snapshot.expectForStates(button, ['focus', 'hover', 'active', 'focus:hover', 'focus:active'] as const, {
    target: cell,
    suffix: 'neutral'
  });
});

test('icon-only enabled buttons are in tab order', async ({ page, setView }) => {
  await setView({ media: 'xs' });
  await page.goto('/button/icon-only');

  await page.locator('#primary button').focus();
  await expect(page.locator('#primary button')).toBeFocused();

  await page.keyboard.press('Tab');
  await expect(page.locator('#neutral button')).toBeFocused();

  await page.keyboard.press('Tab');
  await expect(page.locator('#danger button')).toBeFocused();

  await page.keyboard.press('Tab');
  await expect(page.locator('#size-sm button')).toBeFocused();
});

test('icon-only axe and a11y snapshot', async ({ page, axe, snapshot, setView }) => {
  await setView({ media: 'xs' });
  await page.goto('/button/icon-only');
  await axe();
  await setView({ media: 'xs', theme: 'dark' });
  await axe();
  await snapshot.expectA11y();
});
