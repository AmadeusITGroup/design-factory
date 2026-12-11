import { test } from '../../test';

test('text @non-legacy', async ({ page, snapshot, setView }) => {
  for (const theme of ['light', 'dark'] as const) {
    await setView({ theme, media: 'xs' });
    await page.goto('/skeleton/text');
    await snapshot.expect({ target: page.getByTestId('skeletons'), padding: 10 });
  }
});
