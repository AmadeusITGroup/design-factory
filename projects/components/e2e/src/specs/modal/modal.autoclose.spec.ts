import { type Page, expect } from '@playwright/test';
import type { ModalPO } from '@design-factory/page-objects';
import { test } from '../../test';

type Action = {
  name: string;
  run: (context: { page: Page; modal: ModalPO }) => Promise<void>;
};

const backdropAction = {
  name: 'backdrop click',
  run: ({ page }) => page.mouse.click(1, 1)
} satisfies Action;

const cancelAction = {
  name: 'Cancel',
  run: ({ modal }) => modal.visualRoot.getByRole('button', { name: 'Cancel' }).click()
} satisfies Action;

const escapeAction = {
  name: 'Escape',
  run: ({ page }) => page.keyboard.press('Escape')
} satisfies Action;

const blockedActions = [backdropAction, cancelAction, escapeAction] as const;

const closeButtonAction = {
  name: 'the standard close button',
  run: ({ modal }) => modal.closeButton.click()
} satisfies Action;

const saveAction = {
  name: 'Save changes',
  run: ({ modal }) => modal.visualRoot.getByRole('button', { name: 'Save changes' }).click()
} satisfies Action;

for (const action of [...blockedActions, closeButtonAction, saveAction]) {
  test(`modal closes on ${action.name} by default`, async ({ page, ModalPO }) => {
    await page.goto('/modal/autoclose');

    const modal = ModalPO.get();
    await modal.waitUntilOpen();
    await action.run({ page, modal });
    await expect(modal.locatorRoot).toBeHidden();
  });
}

for (const action of [backdropAction, cancelAction]) {
  test(`modal stays open on ${action.name} when user dismissal is disabled`, async ({ page, ModalPO }) => {
    await page.goto('/modal/autoclose?disableUserDismissal=true');

    const modal = ModalPO.get();
    await modal.waitUntilOpen();
    await action.run({ page, modal });
    await expect(modal.locatorRoot).toBeVisible();
  });
}

test('modal stays open after repeated Escape when user dismissal is disabled', async ({ page, ModalPO }) => {
  await page.goto('/modal/autoclose?disableUserDismissal=true');

  const modal = ModalPO.get();
  await modal.waitUntilOpen();
  for (let attempt = 0; attempt < 3; attempt++) {
    await page.keyboard.press('Escape');
    await expect(modal.locatorRoot).toBeVisible();
  }
});

test('disabling user dismissal hides the standard close button', async ({ page, axe, ModalPO }) => {
  await page.goto('/modal/autoclose?disableUserDismissal=true');

  const modal = ModalPO.get();
  await modal.waitUntilOpen();
  await expect(modal.closeButton).toHaveCount(0);
  await axe();
});

test('modal still closes on Save changes when user dismissal is disabled', async ({ page, ModalPO }) => {
  await page.goto('/modal/autoclose?disableUserDismissal=true');

  const modal = ModalPO.get();
  await modal.waitUntilOpen();
  await saveAction.run({ page, modal });
  await expect(modal.locatorRoot).toBeHidden();
});

test('a dismissal predicate can selectively block Escape @non-legacy', async ({ page, ModalPO }) => {
  await page.goto('/modal/autoclose?disableEscape=true');

  const modal = ModalPO.get();
  await modal.waitUntilOpen();
  await escapeAction.run({ page, modal });
  await expect(modal.locatorRoot).toBeVisible();

  await backdropAction.run({ page, modal });
  await expect(modal.locatorRoot).toBeHidden();
});

test('disabled user dismissal appearance @non-legacy', async ({
  page,
  setView,
  snapshot,
  blurActiveElement,
  ModalPO
}) => {
  await setView({ media: 'sm' });
  await page.goto('/modal/autoclose?disableUserDismissal=true');

  const modal = ModalPO.get();
  await modal.waitUntilOpen();
  await expect(modal.closeButton).toHaveCount(0);
  await blurActiveElement();
  await snapshot.expect({ crop: { target: modal.header, padding: 8 }, suffix: 'non-dismissible' });
});
