import { test } from '../../test';

test('basic', async ({ page, BreadcrumbPO, snapshot, setView }) => {
  for (const media of ['xs', 'md'] as const) {
    await setView({ media });
    await page.goto('/breadcrumb/basic');
    await snapshot.expect({ target: BreadcrumbPO.get().locatorRoot });
  }
});

test('basic rtl', async ({ page, BreadcrumbPO, snapshot, setView }) => {
  for (const media of ['xs', 'md'] as const) {
    await setView({ media, rtl: true });
    await page.goto('/breadcrumb/basic');
    await snapshot.expect({ target: BreadcrumbPO.get().locatorRoot });
  }
});

test('dark', async ({ page, BreadcrumbPO, snapshot, setView }) => {
  await setView({ theme: 'dark', media: 'md' });
  await page.goto('/breadcrumb/basic');
  await snapshot.expect({ target: BreadcrumbPO.get().locatorRoot });
});

test('basic axe and a11y snapshot', async ({ page, axe, snapshot, setView }) => {
  await setView({ media: 'md' });
  await page.goto('/breadcrumb/basic');
  await snapshot.expectA11y(page.locator('body'));
  await axe();

  await setView({ media: 'md', theme: 'dark' });
  await axe();
});
