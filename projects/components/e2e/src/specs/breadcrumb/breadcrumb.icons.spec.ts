import { test } from '../../test';

test('basic', async ({ page, BreadcrumbPO, snapshot, setView }) => {
  for (const rtl of [false, true]) {
    await setView({ media: 'md', rtl });
    await page.goto('/breadcrumb/icons');
    await snapshot.expect({ target: BreadcrumbPO.get().locatorRoot });
  }
});
