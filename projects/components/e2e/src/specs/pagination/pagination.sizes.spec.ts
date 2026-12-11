import { test } from '../../test';

test('sizes screenshots', async ({ page, snapshot, setView }) => {
  await setView({ media: 'sm' });
  await page.goto('/pagination/sizes');

  await snapshot.expect();
});
