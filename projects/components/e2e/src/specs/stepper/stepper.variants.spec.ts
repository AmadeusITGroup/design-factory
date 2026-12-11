import { test } from '../../test';

test(`stepper @legacy`, async ({ snapshot, page, setView }) => {
  for (const rtl of [false, true] as const) {
    await setView({ rtl, media: 'sm' });
    await page.goto('/stepper/basic');
    await snapshot.expect();
  }

  await setView({ rtl: false, theme: 'dark', media: 'sm' });
  await page.goto('/stepper/basic');
  await snapshot.expect();
});
