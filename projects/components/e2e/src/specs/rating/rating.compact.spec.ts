import { test } from '../../test';

test('compact rendering @legacy', async ({ page, snapshot, axe, setView }) => {
  await setView({ media: 'xs' });
  await page.goto('/rating/compact');
  await snapshot.expect({ target: page.locator('#compact-filled'), suffix: 'filled' });
  await snapshot.expect({ target: page.locator('#compact-empty'), suffix: 'empty' });
  await axe();

  await setView({ media: 'xs', theme: 'dark' });
  await axe();
});
