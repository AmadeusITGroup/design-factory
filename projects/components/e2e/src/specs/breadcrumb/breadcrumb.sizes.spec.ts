import { test } from '../../test';

const sizes = ['sm', 'lg'] as const;

test('sizes @legacy', async ({ page, BreadcrumbPO, snapshot, setView }) => {
  await setView({ media: 'md' });
  for (const size of sizes) {
    await page.goto(`/breadcrumb/sizes?size=${size}`);
    await snapshot.expect({ target: BreadcrumbPO.get().locatorRoot, suffix: size });
  }
});
