import { expect } from '@playwright/test';
import { test } from '../../test';

// Signal forms renders the same DOM as the legacy form bindings, so this suite asserts behavior
// only - there are no screenshots to add.

test('signal forms syncs the bound field on user change @non-legacy', async ({ page }) => {
  await page.goto('/toggle/signal-forms');

  const input = page.locator('#signal-forms input.df-toggle-input');
  const fieldValue = page.locator('#field-value');

  await expect(input).not.toBeChecked();
  await expect(fieldValue).toHaveText('off');

  await input.click();
  await expect(input).toBeChecked();
  await expect(fieldValue).toHaveText('on');

  await input.click();
  await expect(input).not.toBeChecked();
  await expect(fieldValue).toHaveText('off');
});

test('signal forms syncs the bound field on keyboard interaction @non-legacy', async ({ page }) => {
  await page.goto('/toggle/signal-forms');

  const input = page.locator('#signal-forms input.df-toggle-input');

  await input.focus();
  await page.keyboard.press('Space');
  await expect(input).toBeChecked();
  await expect(page.locator('#field-value')).toHaveText('on');
});

test('signal forms marks the bound field as touched on blur @non-legacy', async ({ page }) => {
  await page.goto('/toggle/signal-forms');

  const touched = page.locator('#field-touched');
  await expect(touched).toHaveText('untouched');

  await page.locator('#signal-forms input.df-toggle-input').focus();
  await page.locator('#after').focus();

  await expect(touched).toHaveText('touched');
});

test('signal forms honors a disabled() rule @non-legacy', async ({ page }) => {
  await page.goto('/toggle/signal-forms');

  const input = page.locator('#signal-forms input.df-toggle-input');
  await expect(input).toBeEnabled();

  await page.locator('#toggle-disabled').click();
  await expect(input).toBeDisabled();

  await page.locator('#toggle-disabled').click();
  await expect(input).toBeEnabled();
});

test('signal forms focuses the switch through the bound field @non-legacy', async ({ page }) => {
  await page.goto('/toggle/signal-forms');

  await page.locator('#focus-field').click();

  await expect(page.locator('#signal-forms input.df-toggle-input')).toBeFocused();
});

test('signal forms axe @non-legacy', async ({ page, axe, setView }) => {
  await setView({ media: 'xs' });
  await page.goto('/toggle/signal-forms');
  await axe({ selector: '#signal-forms' });
  await setView({ media: 'xs', theme: 'dark' });
  await axe({ selector: '#signal-forms' });
});
