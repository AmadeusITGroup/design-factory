import { test } from '../../test';

test(`sizes`, async ({ page, snapshot, setView }) => {
  await setView({ media: 'sm' });
  await page.goto('/slider/sizes');

  await snapshot.expect({ padding: 10 });
});
