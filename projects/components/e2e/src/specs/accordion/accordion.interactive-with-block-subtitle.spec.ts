import { test } from '../../test';

test(`interactive with block subtitle @non-legacy`, async ({ page, snapshot, setView }) => {
  await setView({ theme: 'light', media: 'md' });
  await page.goto('/accordion/interactive-with-block-subtitle');

  await snapshot.expect({ padding: 5 });
});
