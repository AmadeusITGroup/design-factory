import { test } from '../../test';

test('justified navigation with an external router outlet @non-legacy', async ({ page, snapshot, setView, axe }) => {
  await setView({ media: 'xs' });
  await page.goto('/tabset/nav-outlet');
  await snapshot.expect();
  await axe();
});
