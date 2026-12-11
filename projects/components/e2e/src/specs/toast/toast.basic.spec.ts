import { test } from '../../test';

const legacyVariants = [
  { index: 0, suffix: 'solid-success' },
  { index: 1, suffix: 'solid-error' },
  { index: 2, suffix: 'solid-info' },
  { index: 3, suffix: 'solid-warning' },
  { index: 4, suffix: 'subtle-success' },
  { index: 5, suffix: 'subtle-error' },
  { index: 6, suffix: 'subtle-info' },
  { index: 7, suffix: 'subtle-warning' }
] as const;

const nonLegacyVariants = [
  { index: 0, suffix: 'success' },
  { index: 1, suffix: 'danger' },
  { index: 2, suffix: 'info' },
  { index: 3, suffix: 'warning' }
] as const;

const themes = ['light', 'dark'] as const;

test('basic screenshots @legacy', async ({ page, ToastPO, snapshot, setView }) => {
  for (const theme of themes) {
    await setView({ theme });
    await page.goto('/toast/basic');

    for (const variant of legacyVariants) {
      await snapshot.expect({
        crop: { target: ToastPO.get(variant.index).locatorRoot, padding: 8 },
        suffix: variant.suffix
      });
    }
  }
});

test('basic rtl screenshot @legacy', async ({ page, ToastPO, snapshot, setView }) => {
  await setView({ theme: 'light', rtl: true });
  await page.goto('/toast/basic');

  await snapshot.expect({
    crop: { target: ToastPO.get(0).locatorRoot, padding: 8 },
    suffix: legacyVariants[0].suffix
  });
});

test('basic screenshots @non-legacy', async ({ page, ToastPO, snapshot, setView }) => {
  for (const theme of themes) {
    await setView({ theme });
    await page.goto('/toast/basic');

    for (const variant of nonLegacyVariants) {
      await snapshot.expect({
        crop: { target: ToastPO.get(variant.index).locatorRoot, padding: 8 },
        suffix: variant.suffix
      });
    }
  }
});

test('basic rtl screenshot @non-legacy', async ({ page, ToastPO, snapshot, setView }) => {
  await setView({ theme: 'light', rtl: true });
  await page.goto('/toast/basic');

  await snapshot.expect({
    crop: { target: ToastPO.get(0).locatorRoot, padding: 8 },
    suffix: nonLegacyVariants[0].suffix
  });
});

test('basic axe and a11y snapshot', async ({ page, axe, snapshot, setView }) => {
  await page.goto('/toast/basic');
  await axe();
  await setView({ theme: 'dark' });
  await axe();
  await snapshot.expectA11y();
});
