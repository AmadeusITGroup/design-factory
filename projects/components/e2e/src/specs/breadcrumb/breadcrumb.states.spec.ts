import { test } from '../../test';

test('previous-level item state screenshots @non-legacy', async ({ page, BreadcrumbPO, snapshot, setView }) => {
  await setView({ media: 'md', theme: 'light' });
  await page.goto('/breadcrumb/basic');

  const locatorContainer = page.locator('#container');
  const { locatorRoot } = BreadcrumbPO.get();
  const previousLevelLink = locatorRoot.locator('a').last();

  await snapshot.expectForStates(previousLevelLink, ['focus', 'hover', 'active', 'focus:hover'] as const, {
    target: locatorContainer,
    suffix: 'previous-level'
  });
});
