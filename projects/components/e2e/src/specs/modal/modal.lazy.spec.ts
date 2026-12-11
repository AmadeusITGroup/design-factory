import { expect } from '@playwright/test';
import { test } from '../../test';

test('lazy template with deferred content @non-legacy', async ({ page, ModalPO }) => {
  await page.goto('/modal/lazy');

  const heading = page.getByRole('heading', { name: 'Lazy modal' });
  const deferredContent = page.getByText('Deferred modal content.');

  await expect(heading).toHaveCount(0);
  await page.getByRole('button', { name: 'Open lazy modal' }).click();

  const modal = ModalPO.get();
  await modal.waitUntilOpen();
  await expect(heading).toBeVisible();
  await expect(modal.visualRoot.getByText('Lazy modal content.')).toBeVisible();
  await expect(deferredContent).toBeVisible();

  await modal.visualRoot.getByRole('button', { name: 'Close from deferred content' }).click();
  await expect(heading).toHaveCount(0);
  await expect(deferredContent).toHaveCount(0);

  await page.getByRole('button', { name: 'Open lazy modal' }).click();
  await modal.waitUntilOpen();
  await expect(deferredContent).toBeVisible();
});
