import { test } from '../../test';

test('basic a11y', async ({ page, snapshot }) => {
  await page.goto('/alert/basic');
  await snapshot.expectA11y();
});
