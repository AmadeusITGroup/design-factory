import { test } from '../../test';

// `@angular`: React has no DfDropdown yet, remove the tag once React has a dropdown.

test('addons dropdown @angular', async ({ page, snapshot, setView, axe }) => {
  await setView({ media: 'xs' });
  await page.goto('/input/addons/dropdown');
  await snapshot.expect();
  await axe();
  await setView({ media: 'xs', theme: 'dark' });
  await snapshot.expect();
  await axe();
  await setView({ media: 'xs', theme: 'light', rtl: true });
  await snapshot.expect();
  await snapshot.expectA11y();
});

test('addons dropdown states @angular', async ({ page, snapshot, setView }) => {
  await setView({ media: 'xs' });

  for (const state of ['readonly', 'disabled'] as const) {
    await page.goto(`/input/addons/dropdown?${state}=true`);
    await snapshot.expect({ suffix: state });
  }

  await page.goto('/input/addons/dropdown');
  const input = page.locator('#input-id');
  await input.fill('a');
  await page.keyboard.press('Shift+Tab');
  await snapshot.expect({ suffix: 'invalid' });
  await snapshot.expectForStates(input, ['focus'], { suffix: 'invalid' });
  const dropdownToggle = page.locator('#dropdown-toggle');
  await snapshot.expectForStates(dropdownToggle, ['focus'], { suffix: 'invalid-dropdown' });
  await input.fill('aaa');
  await snapshot.expectForStates(input, ['focus'], { suffix: 'valid' });
  await snapshot.expectForStates(dropdownToggle, ['focus'], { suffix: 'valid-dropdown' });
});
