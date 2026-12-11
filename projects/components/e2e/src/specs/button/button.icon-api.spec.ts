import { test } from '../../test';

test('icon api screenshots @non-legacy', async ({ page, snapshot, setView }) => {
  await setView({ media: 'xs' });
  await page.goto('/button/icon-api');
  await snapshot.expect();
});
