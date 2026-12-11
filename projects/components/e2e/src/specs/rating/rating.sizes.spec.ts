import { test } from '../../test';

test('sizes rendering', async ({ page, snapshot, setView }) => {
  await setView({ media: 'xs' });
  await page.goto('/rating/sizes');
  await snapshot.expect();
});
