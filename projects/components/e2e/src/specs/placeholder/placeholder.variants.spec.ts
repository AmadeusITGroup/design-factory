import { test } from '../../test';

test('widths, sizes and colors screenshots @legacy', async ({ page, snapshot, setView }) => {
  for (const theme of ['light', 'dark'] as const) {
    await setView({ theme });
    await page.goto('/placeholder/variants');
    await snapshot.expect({ target: page.locator('#placeholder-example') });
  }
});

test('variants axe and a11y snapshot @legacy', async ({ page, axe, snapshot, setView }) => {
  await page.goto('/placeholder/variants');
  await axe();
  await setView({ theme: 'dark' });
  await axe();
  await snapshot.expectA11y();
});
