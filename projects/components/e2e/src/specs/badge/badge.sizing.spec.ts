import { test } from '../../test';

const legacySizes = ['small', 'large', 'extra-large'] as const;

test('badge sizes @legacy', async ({ page, snapshot, setView }) => {
  await setView({ theme: 'light' });
  await page.goto('/badge/sizing');

  for (const size of legacySizes) {
    await snapshot.expect({ target: page.locator(`#badge-sizing-${size}`), suffix: size });
  }
});

const nonLegacySizes = ['sm', 'md', 'lg'] as const;

test('badge sizes @non-legacy', async ({ page, snapshot, setView }) => {
  await setView({ theme: 'light' });
  await page.goto('/badge/sizing');

  for (const size of nonLegacySizes) {
    await snapshot.expect({ target: page.locator(`#df-badge-sizing-${size}`), suffix: size });
  }
});
