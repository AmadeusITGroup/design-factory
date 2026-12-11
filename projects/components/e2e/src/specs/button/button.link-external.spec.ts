import { test } from '../../test';

test('external link screenshots', async ({ page, snapshot, setView }) => {
  await setView({ media: 'xs' });
  await page.goto('/button/links-external');
  await snapshot.expect();
  await snapshot.expectA11y();
});
