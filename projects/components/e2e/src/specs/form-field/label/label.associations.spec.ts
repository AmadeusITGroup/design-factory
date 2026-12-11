import { test } from '../../../test';

test('accepts multiple label associations @non-legacy', async ({ page, snapshot, axe }) => {
  await page.goto('/label/associations');
  await snapshot.expectA11y();
  await axe();
});
