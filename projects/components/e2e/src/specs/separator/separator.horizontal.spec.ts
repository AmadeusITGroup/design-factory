import { test } from '../../test';

test('horizontal', async ({ page, snapshot, setView }) => {
  for (const theme of ['light', 'dark'] as const) {
    await setView({ theme, media: 'xs' });
    await page.goto('/separator/horizontal');
    await snapshot.expect({ padding: 5 });
  }
});

test('horizontal a11y snapshot', async ({ page, snapshot }) => {
  await page.goto('/separator/horizontal');
  await snapshot.expectA11y(page.locator('body'));
});
