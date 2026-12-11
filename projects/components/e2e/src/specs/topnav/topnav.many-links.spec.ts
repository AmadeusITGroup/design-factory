import { test } from '../../test';

test(`many-links @legacy`, async ({ page, snapshot, setView }) => {
  for (const rtl of [false, true] as const) {
    for (const theme of ['light', 'dark'] as const) {
      for (const media of ['md', 'lg'] as const) {
        if (!rtl || theme === 'light') {
          await setView({ rtl, theme, media });
          await page.goto('/topnav/many-links');

          await snapshot.expect();
        }
      }
    }
  }
});

test(`many-links axe and a11y snapshot @legacy`, async ({ page, axe, snapshot, setView }) => {
  await page.goto('/topnav/many-links');
  await snapshot.expectA11y();
  await axe();
  await setView({ theme: 'dark' });
  await axe();
});
