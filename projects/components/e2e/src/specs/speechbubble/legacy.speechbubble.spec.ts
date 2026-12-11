import { expect } from '@playwright/test';
import { test } from '../../test';

const route = '/speechbubble';
const examples = {
  basic: 'e2e-speechbubble-basic',
  sizes: 'e2e-speechbubble-size',
  actions: 'e2e-speechbubble-actions'
};

test.describe('speech bubble examples', () => {
  for (const [variant, selector] of Object.entries(examples)) {
    for (const theme of variant === 'basic' ? (['light', 'dark'] as const) : (['light'] as const)) {
      test(`${variant} (${theme}) @legacy`, async ({ page, snapshot, setView }) => {
        await setView({ theme });
        await page.goto(`${route}/${variant}`);
        await snapshot.expect({ crop: { target: page.locator(selector), padding: 8 }, suffix: variant });
      });
    }

    test(`${variant} axe @legacy`, async ({ page, axe, setView }) => {
      await page.goto(`${route}/${variant}`);
      await expect(page.locator(selector)).toBeVisible();
      await axe({ selector });
      await setView({ theme: 'dark' });
      await axe({ selector });
    });
  }
});
