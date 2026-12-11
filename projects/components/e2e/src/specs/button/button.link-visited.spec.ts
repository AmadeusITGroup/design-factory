import { test } from '../../test';

test('visited link screenshots', async ({ page, snapshot, setView }) => {
  await setView({ media: 'xs' });
  await page.goto('/button/links-visited');

  await snapshot.withVisitedState(page.locator('a'), async () => {
    await snapshot.expect({ target: page.locator('#default a') });
    await snapshot.expect({ target: page.locator('#mirror a'), suffix: 'mirror' });
  });
});
