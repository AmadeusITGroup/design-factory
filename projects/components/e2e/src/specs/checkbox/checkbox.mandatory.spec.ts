import { expect } from '@playwright/test';
import { test } from '../../test';

test('mandatory screenshots', async ({ page, snapshot, setView }) => {
  const target = page.locator('#mandatory');
  for (const theme of ['light', 'dark'] as const) {
    await setView({ media: 'xs', theme });
    await page.goto('/checkbox/mandatory');
    await snapshot.expect({ target, padding: 5 });
  }

  await setView({ media: 'xs', theme: 'light', rtl: true });
  await page.goto('/checkbox/mandatory');
  await snapshot.expect({ target, padding: 5 });
});

test('mandatory state and accessibility', async ({ page, axe, snapshot, setView }) => {
  const target = page.locator('#mandatory');
  await setView({ media: 'xs' });
  await page.goto('/checkbox/mandatory');

  await expect(target.getByRole('checkbox')).toHaveAttribute('required', '');
  await expect(target.locator('[aria-hidden="true"]')).toHaveText('*');
  await axe({ selector: '#mandatory' });
  await snapshot.expectA11y(target);
});
