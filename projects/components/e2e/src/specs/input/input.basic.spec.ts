import { expect } from '@playwright/test';
import { test } from '../../test';

test('basic', async ({ page, snapshot, setView, axe }) => {
  await setView({ media: 'xs' });
  await page.goto('/input/basic');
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
    await page.goto(`/input/basic?${state}=true`);
    await snapshot.expect({ suffix: `${state}-unfilled` });
  }

  await page.goto('/input/basic');
  const input = page.locator('#input-id');
  await input.fill('a');
  await expect(page.getByRole('button', { name: 'Clear input' })).toBeVisible();
  await page.keyboard.press('Tab');
  await snapshot.expect({ suffix: 'invalid-focus-clear' });
  await page.keyboard.press('Shift+Tab');
  await snapshot.expect({ suffix: 'invalid-focus-input' });
  await page.keyboard.press('Shift+Tab');
  await snapshot.expect({ suffix: 'invalid' });
  await input.fill('aaa');
  await snapshot.expect({ suffix: 'valid-focus-input' });
  await page.keyboard.press('Tab');
  await snapshot.expect({ suffix: 'valid-focus-clear' });

  for (const state of ['readonly', 'disabled'] as const) {
    await page.goto(`/input/basic?${state}=true`);
    await snapshot.expect({ suffix: `${state}-filled` });
  }

  await page.goto('/input/basic');
  await page.getByRole('button', { name: 'Clear input' }).click();
  await expect.poll(() => input.inputValue()).toBe('');
});
