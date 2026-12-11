import { expect } from '@playwright/test';
import { test } from '../../test';

const route = '/footer';
const examples = {
  basic: 'e2e-footer-basic',
  complex: 'e2e-footer-complex'
};

test.describe('footer examples', () => {
  for (const [variant, selector] of Object.entries(examples)) {
    for (const theme of ['light', 'dark'] as const) {
      test(`${variant} (${theme}) @legacy`, async ({ page, snapshot, setView }) => {
        await setView({ media: variant === 'complex' ? 'md' : 'lg', theme });
        await page.goto(`${route}/${variant}`);
        await snapshot.expect({ crop: { target: page.locator('.df-app-footer'), padding: 8 }, suffix: variant });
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
