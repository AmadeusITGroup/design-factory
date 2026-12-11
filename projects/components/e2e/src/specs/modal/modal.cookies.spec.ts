import { expect } from '@playwright/test';
import { test } from '../../test';

test('cookies', async ({ page, setView, snapshot, blurActiveElement, ModalPO }) => {
  await setView({ media: 'xs' });
  await page.goto('/modal/cookies');

  const modal = ModalPO.get();
  await modal.waitUntilOpen();
  await expect(modal.header.getByRole('button')).toHaveCount(0);
  // Keep this static header visual separate from the modal's initial-focus behavior.
  await blurActiveElement();
  await snapshot.expect({ crop: { target: modal.header, padding: 8 } });
});
