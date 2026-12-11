import { type Page, expect } from '@playwright/test';
import type { ModalPO } from '@design-factory/page-objects';
import { test } from '../../test';

const getTrigger = (page: Page) => page.getByRole('button', { name: 'Open modal' });

const openWithKeyboard = async (page: Page, modal: ModalPO) => {
  const trigger = getTrigger(page);
  await page.keyboard.press('Tab');
  await expect(trigger).toBeFocused();
  await page.keyboard.press('Enter');
  await modal.waitUntilOpen();
};

const expectFocusLoop = async (page: Page, modal: ModalPO) => {
  const cancelButton = modal.visualRoot.getByRole('button', { name: 'Cancel' });
  const saveButton = modal.visualRoot.getByRole('button', { name: 'Save changes' });

  await expect(modal.closeButton).toBeFocused();

  for (const target of [cancelButton, saveButton, modal.closeButton]) {
    await page.keyboard.press('Tab');
    await expect(target).toBeFocused();
  }

  for (const target of [saveButton, cancelButton, modal.closeButton]) {
    await page.keyboard.press('Shift+Tab');
    await expect(target).toBeFocused();
  }
};

test('keyboard opening shows focus on the close button', async ({
  page,
  setView,
  snapshot,
  expectFocusVisible,
  ModalPO
}) => {
  await setView({ media: 'sm' });
  await page.goto('/modal/focus');

  const modal = ModalPO.get();
  const trigger = getTrigger(page);
  await openWithKeyboard(page, modal);

  await expect(modal.closeButton).toBeFocused();
  await expectFocusVisible(modal.closeButton, true);
  await snapshot.expect({ crop: { target: modal.header, padding: 8 }, suffix: 'keyboard' });

  await page.keyboard.press('Escape');
  await expect(modal.locatorRoot).toBeHidden();
  await expect(trigger).toBeFocused();
  await expectFocusVisible(trigger, true);
});

test('mouse opening hides focus on the close button', async ({
  page,
  setView,
  snapshot,
  expectFocusVisible,
  ModalPO
}) => {
  await setView({ media: 'sm' });
  await page.goto('/modal/focus');

  const modal = ModalPO.get();
  const trigger = getTrigger(page);
  await trigger.click();
  await modal.waitUntilOpen();

  await expect(modal.closeButton).toBeFocused();
  await expectFocusVisible(modal.closeButton, false);
  await snapshot.expect({ crop: { target: modal.header, padding: 8 }, suffix: 'mouse' });

  await modal.closeButton.click();
  await expect(modal.locatorRoot).toBeHidden();
  await expect(trigger).toBeFocused();
  await expectFocusVisible(trigger, false);
});

test('legacy focus trap cycles through modal controls @legacy', async ({ page, setView, ModalPO }) => {
  await setView({ media: 'sm' });
  await page.goto('/modal/focus');

  const modal = ModalPO.get();
  await openWithKeyboard(page, modal);
  await expectFocusLoop(page, modal);
});

test('native dialog handles focus after the last modal control @non-legacy', async ({ page, setView, ModalPO }) => {
  await setView({ media: 'sm' });
  await page.goto('/modal/focus');

  const modal = ModalPO.get();
  await openWithKeyboard(page, modal);

  const cancelButton = modal.visualRoot.getByRole('button', { name: 'Cancel' });
  const saveButton = modal.visualRoot.getByRole('button', { name: 'Save changes' });
  const afterModalButton = page.getByRole('button', { name: 'After modal' });

  await expect(modal.closeButton).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(cancelButton).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(saveButton).toBeFocused();
  await page.keyboard.press('Tab');
  await expect
    .poll(() => modal.visualRoot.evaluate((root) => root.contains(root.ownerDocument.activeElement)))
    .toBe(false);
  await expect(afterModalButton).not.toBeFocused();

  await page.keyboard.press('Shift+Tab');
  await expect(saveButton).toBeFocused();
});
