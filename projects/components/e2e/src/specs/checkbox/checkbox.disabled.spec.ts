import { expect } from '@playwright/test';
import { test } from '../../test';

test('disabled screenshots', async ({ page, snapshot, setView }) => {
  for (const theme of ['light', 'dark'] as const) {
    await setView({ media: 'xs', theme });
    await page.goto('/checkbox/disabled');
    await snapshot.expect({ target: page.locator('#disabled'), padding: 5 });
  }
});

test('disabled checkboxes are skipped in tab order', async ({ page, setView }) => {
  await setView({ media: 'xs' });
  await page.goto('/checkbox/disabled');
  await page.locator('#before').focus();
  await page.keyboard.press('Tab');
  await expect(page.locator('#after')).toBeFocused();
});

test('disabled axe and a11y snapshot', async ({ page, axe, snapshot, setView }) => {
  const target = page.locator('#disabled');
  await setView({ media: 'xs' });
  await page.goto('/checkbox/disabled');
  await axe({ selector: '#disabled' });
  await setView({ media: 'xs', theme: 'dark' });
  await axe({ selector: '#disabled' });
  await snapshot.expectA11y(target);
});
