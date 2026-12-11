import { expect } from '@playwright/test';
import type { State } from '@design-factory/playwright-testing';
import { test } from '../../test';

const states: State[] = ['hover', 'focus', 'focus:hover', 'active'];

const legacyVariants = [
  { index: 0, suffix: 'solid' },
  { index: 1, suffix: 'subtle' }
] as const;

const themes = ['light', 'dark'] as const;

test('closable screenshots @legacy', async ({ page, ToastPO, snapshot, setView }) => {
  for (const theme of themes) {
    await setView({ theme });
    await page.goto('/toast/closable');

    for (const variant of legacyVariants) {
      await snapshot.expect({
        crop: { target: ToastPO.get(variant.index).locatorRoot, padding: 8 },
        suffix: variant.suffix
      });
    }
  }
});

test('closable rtl screenshot @legacy', async ({ page, ToastPO, snapshot, setView }) => {
  await setView({ theme: 'light', rtl: true });
  await page.goto('/toast/closable');

  await snapshot.expect({
    crop: { target: ToastPO.get(0).locatorRoot, padding: 8 },
    suffix: legacyVariants[0].suffix
  });
});

test('closable state screenshots @legacy', async ({ page, ToastPO, snapshot }) => {
  await page.goto('/toast/closable');

  for (const variant of legacyVariants) {
    const toast = ToastPO.get(variant.index);
    await snapshot.expectForStates(toast.closeButton, states, {
      crop: { target: toast.locatorRoot, padding: 8 },
      suffix: variant.suffix
    });
  }
});

// The dark theme is covered by the closable action toast.
test('closable screenshot @non-legacy', async ({ page, ToastPO, snapshot }) => {
  await page.goto('/toast/closable');

  await snapshot.expect({
    crop: { target: ToastPO.get().locatorRoot, padding: 8 }
  });
});

test('closable rtl screenshot @non-legacy', async ({ page, ToastPO, snapshot, setView }) => {
  await setView({ theme: 'light', rtl: true });
  await page.goto('/toast/closable');

  await snapshot.expect({
    crop: { target: ToastPO.get().locatorRoot, padding: 8 }
  });
});

test('closable state screenshots @non-legacy', async ({ page, ToastPO, snapshot }) => {
  await page.goto('/toast/closable');

  const toast = ToastPO.get();
  await snapshot.expectForStates(toast.closeButton, states, {
    crop: { target: toast.locatorRoot, padding: 8 }
  });
});

test('close button dismisses the toast', async ({ page, ToastPO, legacy }) => {
  await page.goto('/toast/closable');

  // Close the last toast (legacy renders solid and subtle), so the locator cannot move on to another toast once it is removed.
  const toast = ToastPO.get(legacy ? 1 : 0);
  await toast.closeButton.click();
  await expect(toast.locatorRoot).toBeHidden();

  await page.getByRole('button', { name: 'Reset' }).click();
  await expect(toast.locatorRoot).toBeVisible();
});

test('closable axe and a11y snapshot', async ({ page, axe, snapshot, setView }) => {
  await page.goto('/toast/closable');
  await axe();
  await setView({ theme: 'dark' });
  await axe();
  await snapshot.expectA11y();
});
