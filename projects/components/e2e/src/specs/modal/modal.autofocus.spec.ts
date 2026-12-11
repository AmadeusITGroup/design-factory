import { expect } from '@playwright/test';
import { test } from '../../test';

test('autofocus', async ({ page, setView, snapshot, ModalPO }) => {
  await setView({ media: 'sm' });
  await page.goto('/modal/autofocus');

  const modal = ModalPO.get();
  await modal.waitUntilOpen();

  const saveButton = modal.visualRoot.getByRole('button', { name: 'Save changes' });
  await expect(saveButton).toBeFocused();
  await expect(modal.closeButton).not.toBeFocused();
  await snapshot.expect({ crop: { target: modal.visualRoot, padding: 8 } });
});
