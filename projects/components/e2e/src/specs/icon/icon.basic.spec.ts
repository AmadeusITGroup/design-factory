import { test } from '../../test';

test('basic', async ({ page, snapshot, setView, axe }) => {
  await setView({ media: 'sm' });
  await page.goto('/icon/basic');
  await snapshot.expect();
  await axe();
});
