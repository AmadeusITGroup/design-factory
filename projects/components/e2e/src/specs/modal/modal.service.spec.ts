import { expect } from '@playwright/test';
import { test } from '../../test';

// Most modal e2e scenarios use the declarative component (all other tests use <df-modal> component).
// This just covers opening component content via the service.
test('opens and closes component content through the service @non-legacy', async ({ page, ModalPO }) => {
  await page.goto('/modal/service');
  await page.getByRole('button', { name: 'Open service modal' }).click();

  const modal = ModalPO.get();
  await modal.waitUntilOpen();
  await expect(modal.visualRoot.getByRole('heading', { name: 'Service modal' })).toBeVisible();
  await expect(modal.visualRoot.getByText('Modal created with component content.')).toBeVisible();

  const saveButton = modal.visualRoot.getByRole('button', { name: 'Save changes' });
  await expect(saveButton).toBeFocused();
  await saveButton.click();

  await expect(page.getByText('closed: saved')).toBeVisible();
  await expect(page.locator('body > df-modal')).toHaveCount(0);
});
