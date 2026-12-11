import { test } from '../../test';

test('sizes', async ({ page, snapshot, setView }) => {
  await setView({ media: 'xs' });
  await page.goto('/textarea/sizes');
  await snapshot.expect();
});
