import { test } from '../../test';

test('renders accessible standalone labels for all rating sizes @non-legacy', async ({
  page,
  snapshot,
  axe,
  setView
}) => {
  await setView({ media: 'xs' });
  await page.goto('/rating/label');

  await snapshot.expect();
  await snapshot.expectA11y();
  await axe();

  await setView({ media: 'xs', theme: 'dark' });
  await axe();
});
