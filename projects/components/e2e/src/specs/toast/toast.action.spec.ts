import { expect } from '@playwright/test';
import type { State } from '@design-factory/playwright-testing';
import { test } from '../../test';

const states: State[] = ['hover', 'focus', 'focus:hover', 'active'];

const legacyVariants = [
  { index: 0, suffix: 'solid' },
  { index: 1, suffix: 'subtle' }
] as const;

const nonLegacyVariants = [
  { index: 0, suffix: 'action' },
  { index: 1, suffix: 'action-closable' }
] as const;

const themes = ['light', 'dark'] as const;

test('action screenshots @legacy', async ({ page, ToastPO, snapshot, setView }) => {
  for (const theme of themes) {
    await setView({ theme });
    await page.goto('/toast/action');

    for (const variant of legacyVariants) {
      await snapshot.expect({
        crop: { target: ToastPO.get(variant.index).locatorRoot, padding: 8 },
        suffix: variant.suffix
      });
    }
  }
});

test('action rtl screenshot @legacy', async ({ page, ToastPO, snapshot, setView }) => {
  await setView({ theme: 'light', rtl: true });
  await page.goto('/toast/action');

  await snapshot.expect({
    crop: { target: ToastPO.get(0).locatorRoot, padding: 8 },
    suffix: legacyVariants[0].suffix
  });
});

test('action state screenshots @legacy', async ({ page, ToastPO, snapshot }) => {
  await page.goto('/toast/action');

  // Solid toast: action button only.
  const solidToast = ToastPO.get(0);
  await snapshot.expect({
    crop: { target: solidToast.locatorRoot, padding: 8 },
    suffix: 'solid-action-normal'
  });
  await snapshot.expectForStates(solidToast.actionButton, states, {
    crop: { target: solidToast.locatorRoot, padding: 8 },
    suffix: 'solid-action'
  });

  // Subtle toast: action button and close button.
  const subtleToast = ToastPO.get(1);
  await snapshot.expect({
    crop: { target: subtleToast.locatorRoot, padding: 8 },
    suffix: 'subtle-action-normal'
  });
  await snapshot.expectForStates(subtleToast.actionButton, states, {
    crop: { target: subtleToast.locatorRoot, padding: 8 },
    suffix: 'subtle-action'
  });
  await snapshot.expect({
    crop: { target: subtleToast.locatorRoot, padding: 8 },
    suffix: 'subtle-close-normal'
  });
  await snapshot.expectForStates(subtleToast.closeButton, states, {
    crop: { target: subtleToast.locatorRoot, padding: 8 },
    suffix: 'subtle-close'
  });
});

test('action screenshots @non-legacy', async ({ page, ToastPO, snapshot, setView }) => {
  for (const theme of themes) {
    await setView({ theme });
    await page.goto('/toast/action');

    // In dark mode the closable variant covers the action-only one.
    for (const variant of theme === 'dark' ? [nonLegacyVariants[1]] : nonLegacyVariants) {
      await snapshot.expect({
        crop: { target: ToastPO.get(variant.index).locatorRoot, padding: 8 },
        suffix: variant.suffix
      });
    }
  }
});

test('action rtl screenshot @non-legacy', async ({ page, ToastPO, snapshot, setView }) => {
  await setView({ theme: 'light', rtl: true });
  await page.goto('/toast/action');

  await snapshot.expect({
    crop: { target: ToastPO.get(1).locatorRoot, padding: 8 },
    suffix: nonLegacyVariants[1].suffix
  });
});

test('action state screenshots @non-legacy', async ({ page, ToastPO, snapshot }) => {
  await page.goto('/toast/action');

  const toast = ToastPO.get(1);
  await snapshot.expectForStates(toast.actionButton, states, {
    crop: { target: toast.locatorRoot, padding: 8 },
    suffix: 'action'
  });
});

test('projected action remains interactive @non-legacy', async ({ page, ToastPO }) => {
  await page.goto('/toast/action');

  await ToastPO.get().actionButton.click();
  await expect(page.locator('[test-id="undo-status"]')).toHaveText('Undo completed');
});

test('closable action toast closes and resets', async ({ page, ToastPO }) => {
  await page.goto('/toast/action');

  await ToastPO.get(1).closeButton.click();
  await expect(ToastPO.get(1).locatorRoot).toBeHidden();

  await page.getByRole('button', { name: 'Reset' }).click();
  await expect(ToastPO.get(1).locatorRoot).toBeVisible();
});

test('action axe and a11y snapshot', async ({ page, axe, snapshot, setView }) => {
  await page.goto('/toast/action');
  await axe();
  await setView({ theme: 'dark' });
  await axe();
  await snapshot.expectA11y();
});
