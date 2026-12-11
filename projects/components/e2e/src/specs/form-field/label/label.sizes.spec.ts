import { test } from '../../../test';

test('renders small, medium and large label sizes @non-legacy', async ({ page, snapshot, setView }) => {
  await setView({ media: 'xs' });
  await page.goto('/label/sizes');
  await snapshot.expect({ target: page.locator('#label-sizes') });
});
