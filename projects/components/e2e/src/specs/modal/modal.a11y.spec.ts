import { expect } from '@playwright/test';
import { test } from '../../test';

test('basic a11y', async ({ page, axe, setView, snapshot, ModalPO }) => {
  await page.goto('/modal/basic');

  const modal = ModalPO.get();
  await modal.waitUntilOpen();
  await expect(modal.locatorRoot).toHaveAccessibleName('Basic modal');
  await snapshot.expectA11y(modal);
  await axe();

  await setView({ theme: 'dark' });
  await axe();
});
