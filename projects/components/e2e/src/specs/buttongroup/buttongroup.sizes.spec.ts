import { test } from '../../test';

test('sizes screenshots', async ({ page, snapshot, setView }) => {
  await setView({ media: 'xs' });
  await page.goto('/buttongroup/sizes');
  await snapshot.expect({ target: page.locator('#sizes') });
});
