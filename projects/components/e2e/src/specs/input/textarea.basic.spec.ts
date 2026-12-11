import { test } from '../../test';

test('basic', async ({ page, snapshot, setView, axe }) => {
  await setView({ media: 'xs' });
  await page.goto('/textarea/basic');
  await snapshot.expect();
  await axe();
  await setView({ media: 'xs', theme: 'dark' });
  await snapshot.expect();
  await axe();
  await setView({ media: 'xs', theme: 'light', rtl: true });
  await snapshot.expect();
  await snapshot.expectA11y();
});

test('basic states', async ({ page, snapshot, setView }) => {
  await setView({ media: 'xs' });

  for (const state of ['readonly', 'disabled'] as const) {
    await page.goto(`/textarea/basic?${state}=true`);
    await snapshot.expect({ suffix: `${state}-unfilled` });
  }

  await page.goto('/textarea/basic');
  const input = page.locator('#textarea-id');
  await input.fill('a');
  await page.keyboard.press('Tab');
  await snapshot.expect({ suffix: 'invalid-unfocused' });
  await page.keyboard.press('Shift+Tab');
  await snapshot.expect({ suffix: 'invalid-focused' });
  await input.fill('aaa');
  await snapshot.expect({ suffix: 'valid-focused' });
  await page.keyboard.press('Tab');
  await snapshot.expect({ suffix: 'valid-unfocused' });

  for (const state of ['readonly', 'disabled'] as const) {
    await page.goto(`/textarea/basic?${state}=true`);
    await snapshot.expect({ suffix: `${state}-filled` });
  }
});
