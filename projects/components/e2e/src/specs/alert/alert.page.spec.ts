import { test } from '../../test';

test('page - light', async ({ page, setView, snapshot, axe }) => {
  await setView({ theme: 'light', media: 'xs', height: 130 });
  await page.goto('/alert/page');
  await snapshot.expect();
  await axe();
});
