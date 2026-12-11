import { expect } from '@playwright/test';
import { test } from '../../test';

test(`vertical`, async ({ page, snapshot, setView, axe }) => {
  await setView({ media: 'sm' });
  await page.goto('/slider/vertical');

  await snapshot.expect({ padding: 10 });

  await axe();
  await setView({ theme: 'dark' });
  await axe();

  await snapshot.expectA11y();
});

test(`keyboard vertical LTR @non-legacy`, async ({ page, SliderPO }) => {
  await page.goto('/slider/vertical');
  const handle = SliderPO.get(0).handles.first();
  await handle.focus();

  await expect(handle).toHaveAttribute('aria-valuenow', '50');

  // Vertical LTR: ArrowUp increases, ArrowDown decreases
  await handle.press('ArrowUp');
  await expect(handle).toHaveAttribute('aria-valuenow', '51');
  await handle.press('ArrowDown');
  await expect(handle).toHaveAttribute('aria-valuenow', '50');

  // ArrowRight increases, ArrowLeft decreases
  await handle.press('ArrowRight');
  await expect(handle).toHaveAttribute('aria-valuenow', '51');
  await handle.press('ArrowLeft');
  await expect(handle).toHaveAttribute('aria-valuenow', '50');

  // Home/End
  await handle.press('Home');
  await expect(handle).toHaveAttribute('aria-valuenow', '0');
  await handle.press('End');
  await expect(handle).toHaveAttribute('aria-valuenow', '100');
});

test(`keyboard vertical RTL @non-legacy`, async ({ page, setView, SliderPO }) => {
  await setView({ rtl: true });
  await page.goto('/slider/vertical');
  const handle = SliderPO.get(0).handles.first();
  await handle.focus();

  await expect(handle).toHaveAttribute('aria-valuenow', '50');

  // Vertical RTL: ArrowDown increases, ArrowUp decreases
  await handle.press('ArrowDown');
  await expect(handle).toHaveAttribute('aria-valuenow', '51');
  await handle.press('ArrowUp');
  await expect(handle).toHaveAttribute('aria-valuenow', '50');

  // ArrowLeft decreases, ArrowRight increases
  await handle.press('ArrowLeft');
  await expect(handle).toHaveAttribute('aria-valuenow', '49');
  await handle.press('ArrowRight');
  await expect(handle).toHaveAttribute('aria-valuenow', '50');

  // Home/End behave the same in RTL
  await handle.press('Home');
  await expect(handle).toHaveAttribute('aria-valuenow', '0');
  await handle.press('End');
  await expect(handle).toHaveAttribute('aria-valuenow', '100');
});

test(`vertical flip @non-legacy`, async ({ page, snapshot, setView }) => {
  await setView({ media: 'sm' });

  await page.goto('/slider/vertical?flip=1');
  await snapshot.expect({ padding: 10, suffix: 'flip' });

  await setView({ rtl: true });
  await page.goto('/slider/vertical?flip=1');
  await snapshot.expect({ padding: 10, suffix: 'flip' });
});

test(`vertical labels @non-legacy`, async ({ page, snapshot, setView }) => {
  await setView({ media: 'sm' });

  await page.goto('/slider/vertical?showValueLabels=false');
  await snapshot.expect({ padding: 10, suffix: 'no-value-labels' });

  await page.goto('/slider/vertical?showMinMaxLabels=false');
  await snapshot.expect({ padding: 10, suffix: 'no-min-max-labels' });

  await page.goto('/slider/vertical?showValueLabels=false&showMinMaxLabels=false');
  await snapshot.expect({ padding: 10, suffix: 'no-labels' });
});

test(`vertical ticks @non-legacy`, async ({ page, snapshot, setView }) => {
  await setView({ media: 'sm' });

  // showTickValues alone should match the default snapshot (no ticks visible)
  await page.goto('/slider/vertical?showTickValues=1');
  await snapshot.expect({ padding: 10 });

  await page.goto('/slider/vertical?showTicks=1&showTickValues=1');
  await snapshot.expect({ padding: 10, suffix: 'ticks-and-values' });

  await page.goto('/slider/vertical?showTicks=1&showTickValues=false');
  await snapshot.expect({ padding: 10, suffix: 'ticks-only' });
});
