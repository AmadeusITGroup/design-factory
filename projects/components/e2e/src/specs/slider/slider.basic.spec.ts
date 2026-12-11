import { expect } from '@playwright/test';
import { test } from '../../test';

test(`basic`, async ({ page, snapshot, setView, SliderPO }) => {
  for (const theme of ['light', 'dark'] as const) {
    await setView({ theme, media: 'sm' });
    await page.goto('/slider/basic');
    const sliderPO = SliderPO.get();

    await snapshot.expect({ padding: 10 });
    await snapshot.expectForStates(sliderPO.handles, ['focus', 'hover', 'active', 'focus:hover'], {
      padding: 10
    });
  }
});

test(`basic rtl`, async ({ page, snapshot, setView }) => {
  await setView({ rtl: true, media: 'sm' });
  await page.goto('/slider/basic');

  await snapshot.expect({ padding: 10 });
});

test(`basic ticks @non-legacy`, async ({ page, snapshot, setView }) => {
  await setView({ media: 'sm' });

  // showTickValues alone should match the default snapshot (no ticks visible)
  await page.goto('/slider/basic?showTickValues=1');
  await snapshot.expect({ padding: 10 });

  await page.goto('/slider/basic?showTicks=1&showTickValues=1');
  await snapshot.expect({ padding: 10, suffix: 'ticks-and-values' });

  await page.goto('/slider/basic?showTicks=1&showTickValues=false');
  await snapshot.expect({ padding: 10, suffix: 'ticks-only' });
});

test(`keyboard LTR @non-legacy`, async ({ page, SliderPO }) => {
  await page.goto('/slider/basic');
  const handle = SliderPO.get().handles.first();
  await handle.focus();

  await expect(handle).toHaveAttribute('aria-valuenow', '50');

  // Arrow keys
  await handle.press('ArrowRight');
  await expect(handle).toHaveAttribute('aria-valuenow', '51');
  await handle.press('ArrowLeft');
  await expect(handle).toHaveAttribute('aria-valuenow', '50');
  await handle.press('ArrowUp');
  await expect(handle).toHaveAttribute('aria-valuenow', '51');
  await handle.press('ArrowDown');
  await expect(handle).toHaveAttribute('aria-valuenow', '50');

  // PageUp/PageDown move by 10% of (max - min)
  await handle.press('PageUp');
  await expect(handle).toHaveAttribute('aria-valuenow', '60');
  await handle.press('PageDown');
  await expect(handle).toHaveAttribute('aria-valuenow', '50');

  // Home/End
  await handle.press('Home');
  await expect(handle).toHaveAttribute('aria-valuenow', '0');
  await handle.press('End');
  await expect(handle).toHaveAttribute('aria-valuenow', '100');

  // Boundaries
  await handle.press('ArrowRight');
  await expect(handle).toHaveAttribute('aria-valuenow', '100');
  await handle.press('ArrowUp');
  await expect(handle).toHaveAttribute('aria-valuenow', '100');
  await handle.press('Home');
  await handle.press('ArrowLeft');
  await expect(handle).toHaveAttribute('aria-valuenow', '0');
  await handle.press('ArrowDown');
  await expect(handle).toHaveAttribute('aria-valuenow', '0');
});

test(`keyboard RTL @non-legacy`, async ({ page, setView, SliderPO }) => {
  await setView({ rtl: true });
  await page.goto('/slider/basic');
  const handle = SliderPO.get().handles.first();
  await handle.focus();

  await expect(handle).toHaveAttribute('aria-valuenow', '50');

  // In RTL: ArrowLeft increases, ArrowRight decreases
  await handle.press('ArrowLeft');
  await expect(handle).toHaveAttribute('aria-valuenow', '51');
  await handle.press('ArrowRight');
  await expect(handle).toHaveAttribute('aria-valuenow', '50');

  // ArrowUp/ArrowDown unchanged
  await handle.press('ArrowUp');
  await expect(handle).toHaveAttribute('aria-valuenow', '51');
  await handle.press('ArrowDown');
  await expect(handle).toHaveAttribute('aria-valuenow', '50');

  // Home/End behave the same in RTL
  await handle.press('Home');
  await expect(handle).toHaveAttribute('aria-valuenow', '0');
  await handle.press('End');
  await expect(handle).toHaveAttribute('aria-valuenow', '100');
});

test(`basic flip @non-legacy`, async ({ page, snapshot, setView }) => {
  await setView({ media: 'sm' });

  await page.goto('/slider/basic?flip=1');
  await snapshot.expect({ padding: 10, suffix: 'flip' });

  await setView({ rtl: true });
  await page.goto('/slider/basic?flip=1');
  await snapshot.expect({ padding: 10, suffix: 'flip' });
});

test(`basic labels @non-legacy`, async ({ page, snapshot, setView }) => {
  await setView({ media: 'sm' });

  await page.goto('/slider/basic?showValueLabels=false');
  await snapshot.expect({ padding: 10, suffix: 'no-value-labels' });

  await page.goto('/slider/basic?showMinMaxLabels=false');
  await snapshot.expect({ padding: 10, suffix: 'no-min-max-labels' });

  await page.goto('/slider/basic?showValueLabels=false&showMinMaxLabels=false');
  await snapshot.expect({ padding: 10, suffix: 'no-labels' });
});

test(`basic a11y`, async ({ page, snapshot, axe, setView }) => {
  await page.goto('/slider/basic');
  await axe();
  await setView({ theme: 'dark' });
  await axe();
  await snapshot.expectA11y();
});
