import { expect } from '@playwright/test';
import { test } from '../../../test';

test('infers required state and size from associated controls @non-legacy', async ({ page, axe }) => {
  await page.goto('/label/inference');

  const smallLabel = page.getByText('Small inferred required', { exact: true });
  const mediumLabel = page.getByText('Medium inferred optional', { exact: true });
  const largeLabel = page.getByText('Large inferred optional', { exact: true });
  await expect(smallLabel).toHaveClass(/df-label-sm/);
  await expect(mediumLabel).not.toHaveClass(/df-label-sm/);
  await expect(mediumLabel).not.toHaveClass(/df-label-lg/);
  await expect(largeLabel).toHaveClass(/df-label-lg/);

  await expect(page.locator('.field').first().locator('.df-label-mandatory-indicator')).toBeVisible();
  await expect(page.locator('.field').last().locator('.df-label-mandatory-indicator')).not.toBeVisible();

  await expect(page.getByRole('textbox', { name: 'Small inferred required', exact: true })).toHaveAttribute(
    'aria-required',
    'true'
  );
  await expect(page.getByRole('textbox', { name: 'Required without indicator', exact: true })).toHaveAttribute(
    'aria-required',
    'true'
  );

  await axe();
});
