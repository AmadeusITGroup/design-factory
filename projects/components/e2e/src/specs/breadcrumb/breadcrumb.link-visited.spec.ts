import { test } from '../../test';

test('visited link screenshots', async ({ page, snapshot, setView }) => {
  await setView({ media: 'md', theme: 'light' });
  await page.goto('/breadcrumb/links-visited');

  const previousLevelLink = page.locator('#default a').last();

  await snapshot.withVisitedState(previousLevelLink, async () => {
    await snapshot.expect({ target: page.locator('#default') });

    await snapshot.expectForStates(previousLevelLink, ['focus', 'hover', 'active', 'focus:hover'] as const, {
      target: page.locator('#default'),
      suffix: 'visited-previous-level'
    });
  });
});
