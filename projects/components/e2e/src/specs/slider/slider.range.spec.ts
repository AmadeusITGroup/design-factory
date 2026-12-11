import { expect } from '@playwright/test';
import { test } from '../../test';

test(`range`, async ({ page, snapshot, setView, axe }) => {
  await setView({ media: 'sm' });
  await page.goto('/slider/range');

  await snapshot.expect({ padding: 10 });

  await axe();
  await setView({ theme: 'dark' });
  await axe();

  await snapshot.expectA11y();
});

test(`range labels @non-legacy`, async ({ page, snapshot, setView }) => {
  await setView({ media: 'sm' });

  await page.goto('/slider/range?showValueLabels=false');
  await snapshot.expect({ padding: 10, suffix: 'no-value-labels' });

  await page.goto('/slider/range?showMinMaxLabels=false');
  await snapshot.expect({ padding: 10, suffix: 'no-min-max-labels' });

  await page.goto('/slider/range?showValueLabels=false&showMinMaxLabels=false');
  await snapshot.expect({ padding: 10, suffix: 'no-labels' });
});

test(`range minRange @non-legacy`, async ({ page, SliderPO }) => {
  await page.goto('/slider/range?minRange=20');
  const handles = SliderPO.get().handles;

  await expect(handles.first()).toHaveAttribute('aria-valuenow', '20');
  await expect(handles.nth(1)).toHaveAttribute('aria-valuenow', '80');

  // First handle pressed End: clamped to 60 (second handle 80 − minRange 20)
  await handles.first().focus();
  await handles.first().press('End');
  await expect(handles.first()).toHaveAttribute('aria-valuenow', '60');
  await expect(handles.nth(1)).toHaveAttribute('aria-valuenow', '80');
});

test(`range maxRange @non-legacy`, async ({ page, SliderPO }) => {
  await page.goto('/slider/range?maxRange=30');
  const handles = SliderPO.get().handles;

  // Initial [20, 80] is kept (constraint only applies on change)
  await expect(handles.first()).toHaveAttribute('aria-valuenow', '20');
  await expect(handles.nth(1)).toHaveAttribute('aria-valuenow', '80');

  // First handle pressed Home: clamped to 50 (second handle 80 − maxRange 30)
  await handles.first().focus();
  await handles.first().press('Home');
  await expect(handles.first()).toHaveAttribute('aria-valuenow', '50');
  await expect(handles.nth(1)).toHaveAttribute('aria-valuenow', '80');

  // Second handle pressed End: clamped to 80 (first handle 50 + maxRange 30)
  await handles.nth(1).focus();
  await handles.nth(1).press('End');
  await expect(handles.first()).toHaveAttribute('aria-valuenow', '50');
  await expect(handles.nth(1)).toHaveAttribute('aria-valuenow', '80');
});

test(`range keyboard @non-legacy`, async ({ page, SliderPO }) => {
  await page.goto('/slider/range');
  const handles = SliderPO.get().handles;

  // Range slider [20, 80] — sorted: first=20, second=80
  await expect(handles.first()).toHaveAttribute('aria-valuenow', '20');
  await expect(handles.nth(1)).toHaveAttribute('aria-valuenow', '80');

  // Press End on first handle → goes to 100, handles reorder
  await handles.first().focus();
  await handles.first().press('End');
  await expect(handles.first()).toHaveAttribute('aria-valuenow', '80');
  await expect(handles.nth(1)).toHaveAttribute('aria-valuenow', '100');
});
