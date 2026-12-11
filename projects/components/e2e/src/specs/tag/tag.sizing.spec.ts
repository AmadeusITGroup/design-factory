import { test } from '../../test';

const legacySizes = ['default', 'large', 'extra-large'] as const;

test('tag sizes @legacy', async ({ page, snapshot, setView }) => {
  await setView({ theme: 'light' });
  await page.goto('/tag/sizing');

  for (const size of legacySizes) {
    await snapshot.expect({ target: page.locator(`#tag-sizing-${size}`), suffix: size });
  }
});

const nonLegacySizes = ['md', 'lg'] as const;

test('tag sizes @non-legacy', async ({ page, snapshot, setView }) => {
  await setView({ theme: 'light' });
  await page.goto('/tag/sizing');

  for (const size of nonLegacySizes) {
    await snapshot.expect({ target: page.locator(`#df-tag-sizing-${size}`), suffix: size });
  }
});
