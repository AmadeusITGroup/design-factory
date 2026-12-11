import { test } from '../../test';

test('background screenshots', async ({ page, PaginationPO, snapshot, legacy }) => {
  await page.goto('/pagination/background');

  await snapshot.expect({ target: PaginationPO.get(0).locatorRoot, padding: 10 });
  if (!legacy) {
    await snapshot.expect({ target: PaginationPO.get(1).locatorRoot, padding: 10, suffix: 'nav' });
  }
});
