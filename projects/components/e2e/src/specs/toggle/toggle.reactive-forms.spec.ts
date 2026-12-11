import { expect } from '@playwright/test';
import { test } from '../../test';

// Reactive and template-driven forms render the same DOM as the signal-forms bindings, so this
// suite asserts behavior only - there are no screenshots to add.
// `@angular`: React covers form integration with the signal-forms route only (team review decision on #4025).
// Reactive and template-driven forms are Angular only.

test('reactive forms syncs the form control on user change @non-legacy @angular', async ({ page }) => {
  await page.goto('/toggle/reactive-forms');

  const input = page.locator('#reactive-forms input.df-toggle-input');
  const controlValue = page.locator('#control-value');

  await expect(input).not.toBeChecked();
  await expect(controlValue).toHaveText('off');

  await input.click();
  await expect(input).toBeChecked();
  await expect(controlValue).toHaveText('on');

  await input.click();
  await expect(input).not.toBeChecked();
  await expect(controlValue).toHaveText('off');
});

test('reactive forms syncs the form control on keyboard interaction @non-legacy @angular', async ({ page }) => {
  await page.goto('/toggle/reactive-forms');

  const input = page.locator('#reactive-forms input.df-toggle-input');

  await input.focus();
  await page.keyboard.press('Space');
  await expect(input).toBeChecked();
  await expect(page.locator('#control-value')).toHaveText('on');
});

test('reactive forms marks the form control as touched on blur @non-legacy @angular', async ({ page }) => {
  await page.goto('/toggle/reactive-forms');

  const touched = page.locator('#control-touched');
  await expect(touched).toHaveText('untouched');

  await page.locator('#reactive-forms input.df-toggle-input').focus();
  await page.locator('#after').focus();

  await expect(touched).toHaveText('touched');
});

test('reactive forms honors formControl.disable() and enable() @non-legacy @angular', async ({ page }) => {
  await page.goto('/toggle/reactive-forms');

  const input = page.locator('#reactive-forms input.df-toggle-input');
  await expect(input).toBeEnabled();

  await page.locator('#toggle-disabled').click();
  await expect(input).toBeDisabled();

  await page.locator('#toggle-disabled').click();
  await expect(input).toBeEnabled();
});

test('template-driven forms syncs [(ngModel)] on user change @non-legacy @angular', async ({ page }) => {
  await page.goto('/toggle/reactive-forms');

  const input = page.locator('#template-driven input.df-toggle-input');
  const modelValue = page.locator('#ng-model-value');

  await expect(input).not.toBeChecked();
  await expect(modelValue).toHaveText('off');

  await input.click();
  await expect(input).toBeChecked();
  await expect(modelValue).toHaveText('on');
});
