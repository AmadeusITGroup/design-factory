import { expect } from '@playwright/test';
import { test } from '../../test';

test('two items — no back-arrow at mobile breakpoint @non-legacy', async ({
  page,
  BreadcrumbPO,
  snapshot,
  setView
}) => {
  await setView({ media: 'xs' });
  await page.goto('/breadcrumb/two-items');

  // With only 2 items (link + current page), nothing is hidden by the mobile truncation rule, so
  // the back-arrow must not be rendered.
  const backArrowCount = await BreadcrumbPO.get().locatorRoot.locator('a .df-breadcrumb-back-arrow').count();
  expect(backArrowCount).toBe(0);

  await snapshot.expect({ target: BreadcrumbPO.get().locatorRoot });
});
