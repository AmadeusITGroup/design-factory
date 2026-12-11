import { test } from '../../test';

test('addons text', async ({ page, snapshot, setView, axe }) => {
  await setView({ media: 'xs' });
  await page.goto('/input/addons/text');
  await snapshot.expect();
  await axe();
  await setView({ media: 'xs', theme: 'dark' });
  await snapshot.expect();
  await axe();
  await setView({ media: 'xs', theme: 'light', rtl: true });
  await snapshot.expect();
  await snapshot.expectA11y();
});

test('addons text states', async ({ page, snapshot, setView }) => {
  await setView({ media: 'xs' });

  for (const state of ['readonly', 'disabled'] as const) {
    await page.goto(`/input/addons/text?${state}=true`);
    await snapshot.expect({ suffix: state });
  }

  await page.goto('/input/addons/text');
  const input = page.locator('#input-id');
  await input.fill('a');
  await page.keyboard.press('Shift+Tab');
  await snapshot.expect({ suffix: 'invalid' });
  await snapshot.expectForStates(input, ['focus'], { suffix: 'invalid' });
  await input.fill('aaa');
  await snapshot.expectForStates(input, ['focus'], { suffix: 'valid' });
});
