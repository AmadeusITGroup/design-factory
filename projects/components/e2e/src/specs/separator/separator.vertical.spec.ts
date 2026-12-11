import { test } from '../../test';

test('vertical', async ({ page, snapshot, setView }) => {
  for (const theme of ['light', 'dark'] as const) {
    await setView({ theme, media: 'xs' });
    await page.goto('/separator/vertical');
    await snapshot.expect({ padding: 5 });
  }
});

test('vertical a11y snapshot', async ({ page, snapshot }) => {
  await page.goto('/separator/vertical');
  await snapshot.expectA11y(page.locator('body'));
});
