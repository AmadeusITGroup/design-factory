import { expect } from '@playwright/test';
import { test } from '../../test';

test(`disabled`, async ({ page, snapshot, setView }) => {
  await setView({ media: 'sm' });
  await page.goto('/slider/disabled');

  await snapshot.expect({ padding: 10 });
  await setView({ media: 'sm', theme: 'dark' });
  await snapshot.expect({ padding: 10 });

  await snapshot.expectA11y();
});

test(`disabled keyboard @non-legacy`, async ({ page, SliderPO }) => {
  await page.goto('/slider/disabled');
  const handle = SliderPO.get().handles.first();

  await expect(handle).toHaveAttribute('aria-valuenow', '50');

  await handle.press('ArrowRight');
  await expect(handle).toHaveAttribute('aria-valuenow', '50');

  await handle.press('Home');
  await expect(handle).toHaveAttribute('aria-valuenow', '50');

  await handle.press('End');
  await expect(handle).toHaveAttribute('aria-valuenow', '50');
});
