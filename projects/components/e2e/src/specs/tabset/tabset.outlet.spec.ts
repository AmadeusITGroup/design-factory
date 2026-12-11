import { test } from '../../test';

test('panels render after a banner outside the tabset', async ({ page, snapshot, setView }) => {
  await setView({ media: 'xs' });
  await page.goto('/tabset/outlet');
  await snapshot.expect();
});
