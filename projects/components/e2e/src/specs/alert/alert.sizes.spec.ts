import { test } from '../../test';

test('renders different sizes', async ({ page, snapshot, setView }) => {
  await setView({ media: 'xs' });
  await page.goto('/alert/sizes');
  await snapshot.expect();
});
