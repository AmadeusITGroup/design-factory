import { expect } from '@playwright/test';
import { test } from '../../test';

test(`collapse button`, async ({ page, snapshot, AlertPO, setView }) => {
  for (const theme of ['light', 'dark'] as const) {
    await setView({ theme, media: 'sm' });
    await page.goto('/alert/collapsible');

    const alert = AlertPO.get();
    await expect(alert.collapsedContent).toBeHidden();
    await snapshot.expectForStates(alert.collapseButton, ['hover', 'active', 'focus', 'focus:hover']);
  }
});
