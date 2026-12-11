import { test } from '../../../test';

test('renders different sizes', async ({ page, snapshot, setView }) => {
  await setView({ media: 'xs' });
  await page.goto('/form-field/input/sizes');
  await snapshot.expect();
});
