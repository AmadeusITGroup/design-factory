import { test } from '../../test';

test('sizes screenshots', async ({ page, snapshot, setView }) => {
  const target = page.locator('#sizes');
  for (const theme of ['light', 'dark'] as const) {
    await setView({ media: 'xs', theme });
    await page.goto('/checkbox/sizes');
    await snapshot.expect({ target, padding: 5 });
  }
});

test('sizes axe and a11y snapshot', async ({ page, snapshot, axe, setView }) => {
  const target = page.locator('#sizes');
  await setView({ media: 'xs' });
  await page.goto('/checkbox/sizes');
  await axe({ selector: '#sizes' });
  await setView({ media: 'xs', theme: 'dark' });
  await axe({ selector: '#sizes' });
  await snapshot.expectA11y(target);
});
