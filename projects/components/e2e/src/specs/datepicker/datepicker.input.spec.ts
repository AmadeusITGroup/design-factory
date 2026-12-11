import { test } from '../../test';

test(`search @legacy`, async ({ page, resetPage, snapshot, setView }) => {
  for (const rtl of [false, true] as const) {
    for (const withValue of [false, true] as const) {
      for (const state of ['default', 'disabled', 'readOnly'] as const) {
        await setView({ rtl, media: 'xs' });
        await page.goto(`/datepicker/input?${state}=true${withValue ? '&withValue=true' : ''}`);
        await snapshot.expect({ suffix: `${withValue ? 'withValue' : 'withoutValue'}-${state}` });
        if (state !== 'disabled') {
          await snapshot.expectForStates(page.locator('input'), ['focus'], {
            suffix: `${withValue ? 'withValue' : 'withoutValue'}-${state}`
          });
          // Reset text selection left by the focus snapshot before the next visual variant.
          await resetPage();
        }
      }
    }
  }
});

test(`search dark withValue-default @legacy`, async ({ page, snapshot, setView }) => {
  await setView({ theme: 'dark', media: 'xs' });
  await page.goto(`/datepicker/input?withValue=true`);
  await snapshot.expect({ suffix: `withValue-default` });
});

test(`search axe and a11y snapshot @legacy`, async ({ page, axe, snapshot, setView }) => {
  await page.goto('/datepicker/input');
  await snapshot.expectA11y();
  await axe();
  await setView({ theme: 'dark' });
  await axe();
});
