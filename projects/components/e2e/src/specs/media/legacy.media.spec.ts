import { expect } from '@playwright/test';
import { test } from '../../test';

const route = '/media';

test.describe('media examples', () => {
  for (const theme of ['light', 'dark'] as const) {
    test(`list (${theme}) @legacy`, async ({ page, snapshot, setView }) => {
      await setView({ theme });
      await page.goto(`${route}/list`);
      await snapshot.expect({ crop: { target: page.locator('e2e-media-list'), padding: 8 }, suffix: 'list' });
    });
  }

  for (const [name, index] of [
    ['interactive', 0],
    ['sizes', 1],
    ['vertical', 2]
  ] as const) {
    test(`${name} @legacy`, async ({ page, snapshot }) => {
      await page.goto(`${route}/${name}`);
      const target = page.locator(`e2e-media-${name}`);
      const button = target.locator('.df-media-button-interactive').nth(index);
      const capture = { crop: { target, padding: 8 }, suffix: name };
      await snapshot.expect(capture);
      await snapshot.expectForStates(button, ['hover', 'focus', 'focus:hover', 'active'], capture);
    });
  }

  for (const name of ['basic', 'order', 'list', 'interactive', 'sizes', 'vertical']) {
    test(`${name} axe @legacy`, async ({ page, axe, setView }) => {
      const selector = `e2e-media-${name}`;
      await page.goto(`${route}/${name}`);
      await expect(page.locator(selector)).toBeVisible();
      await axe({ selector });
      await setView({ theme: 'dark' });
      await axe({ selector });
    });
  }
});
