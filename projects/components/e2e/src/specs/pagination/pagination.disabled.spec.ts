import { test } from '../../test';
import { expect } from '@playwright/test';

test('disabled screenshot', async ({ page, PaginationPO, snapshot, setView }) => {
  await setView({ media: 'sm' });
  await page.goto('/pagination/disabled');

  await snapshot.expect({ target: PaginationPO.get().locatorRoot, padding: 10 });
});

test('disabled controls are skipped in tab order', async ({ page, setView }) => {
  await setView({ media: 'sm' });
  await page.goto('/pagination/disabled');

  const beforeButton = page.getByRole('button', { name: 'Before' });
  const afterButton = page.getByRole('button', { name: 'After' });

  await beforeButton.click();
  await expect(beforeButton).toBeFocused();

  await page.keyboard.press('Tab');
  await expect(afterButton).toBeFocused();
});

test('disabled axe and a11y snapshot @non-legacy', async ({ page, axe, snapshot, setView, PaginationPO }) => {
  await setView({ media: 'sm' });
  await page.goto('/pagination/disabled');
  await axe();
  await setView({ media: 'sm', theme: 'dark' });
  await axe();
  await snapshot.expectA11y(PaginationPO.get().locatorRoot);
  await snapshot.expectA11y(PaginationPO.get(1).locatorRoot, { suffix: 'input' });
});
