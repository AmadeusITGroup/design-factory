import { test } from '../../test';

const sizes = ['md', 'lg'] as const;
const variants = ['soft', 'outline'] as const;

test('tag button sizes @non-legacy', async ({ page, snapshot, setView }) => {
  await setView({ theme: 'light' });
  await page.goto('/tag-button/sizing');

  for (const size of sizes) {
    for (const variant of variants) {
      await snapshot.expect({
        target: page.locator(`#df-tag-button-sizing-${size}-${variant}`),
        suffix: `${size}-${variant}`
      });
    }
  }
});
