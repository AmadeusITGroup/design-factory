import { test } from '../../test';

test('default @non-legacy', async ({ page, snapshot, AlertPO, setView, axe }) => {
  await setView({ media: 'xs' });
  await page.goto('/alert/default');

  const alert = AlertPO.get();
  await snapshot.expect();
  await snapshot.expectA11y(alert);
  await axe();
});
