import { test } from '../../test';

test('variants @non-legacy', async ({ page, snapshot, setView }) => {
  for (const theme of ['light', 'dark'] as const) {
    await setView({ theme, media: 'xs' });
    await page.goto('/skeleton/variants');
    await snapshot.expect({ padding: 10 });
  }
});

test('variants a11y snapshot @non-legacy', async ({ page, snapshot }) => {
  await page.goto('/skeleton/variants');
  await snapshot.expectA11y(page.locator('body'));
});
