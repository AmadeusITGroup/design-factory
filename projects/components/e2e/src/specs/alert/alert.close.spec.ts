import { test } from '../../test';

test(`close button`, async ({ page, snapshot, AlertPO, setView }) => {
  for (const theme of ['light', 'dark'] as const) {
    await setView({ theme, media: 'xs' });
    await page.goto('/alert/basic');
    const { closeButton } = AlertPO.get();
    await snapshot.expectForStates(closeButton, ['hover', 'active', 'focus', 'focus:hover']);
  }
});
