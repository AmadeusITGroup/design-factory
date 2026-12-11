import { expect } from '@playwright/test';
import { test } from '../../test';

test('native select snapshots @legacy', async ({ page, snapshot, setView }) => {
  for (const view of [{}, { theme: 'dark' }, { rtl: true, theme: 'light' }] as const) {
    await setView({ media: 'sm', ...view });
    for (const state of ['default', 'disabled', 'invalid']) {
      await page.goto(`/select/native?state=${state}`);
      await snapshot.expect({ suffix: state });
    }
  }
});

test('native selection and focus @legacy', async ({ page, snapshot, setView }) => {
  await setView({ media: 'sm' });
  await page.goto('/select/native');
  const single = page.locator('#md-false');
  await single.selectOption('london');
  await expect(single).toHaveValue('london');
  const multiple = page.locator('#md-true');
  await multiple.selectOption(['paris', 'lyon']);
  await expect(multiple).toHaveValues(['paris', 'lyon']);
  await snapshot.expect({ suffix: 'selected' });
  await snapshot.expectForStates(single, ['focus'], { suffix: 'single' });
  await snapshot.expectForStates(multiple, ['focus'], { suffix: 'multiple' });
});

for (const state of ['default', 'disabled', 'invalid']) {
  test(`native ${state} axe and aria snapshot @legacy`, async ({ page, snapshot, setView, axe }) => {
    await setView({ media: 'sm' });
    await page.goto(`/select/native?state=${state}`);
    await snapshot.expectA11y(undefined, { suffix: state });
    for (const theme of ['light', 'dark'] as const) {
      await setView({ theme });
      // axe cannot resolve contrast through the native select's background-image arrow.
      await axe({ ignoreIncomplete: ['color-contrast'] });
    }
  });
}
