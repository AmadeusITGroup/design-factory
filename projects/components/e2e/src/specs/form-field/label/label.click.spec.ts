import { expect } from '@playwright/test';
import { test } from '../../../test';

test('handles native and custom control label clicks @non-legacy', async ({ page }) => {
  await page.goto('/label/click');

  const input = page.locator('#click-input');
  await page.getByText('Text input label', { exact: true }).click();
  await expect(input).toBeFocused();

  const checkbox = page.locator('#click-checkbox');
  await expect(checkbox).not.toBeChecked();
  await page.getByText('Native checkbox label', { exact: true }).click();
  await expect(checkbox).toBeChecked();
  await expect(checkbox).toBeFocused();

  const customCheckbox = page.getByRole('checkbox', { name: 'Custom checkbox label' });
  await expect(customCheckbox).not.toBeChecked();
  await page.getByText('Custom checkbox label', { exact: true }).click();
  await expect(customCheckbox).not.toBeChecked();
});
