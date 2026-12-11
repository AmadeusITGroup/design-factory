import { test } from '../../test';

test('sizes screenshots', async ({ page, snapshot, setView }) => {
  await setView({ media: 'xs' });
  await page.goto('/button/sizes');
  await snapshot.expect({ target: page.locator('#sizes') });
});
