import { test } from '../../../test';

test('horizontal display @non-legacy', async ({ page, snapshot, setView, axe }) => {
  await page.goto(`/form-field/input/horizontal`);
  for (const rtl of [false, true] as const) {
    await setView({ rtl, media: 'lg', theme: 'light' });
    await snapshot.expect();
  }
  await axe();
});
