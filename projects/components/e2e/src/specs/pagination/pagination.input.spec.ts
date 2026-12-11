import { test } from '../../test';

test('input screenshots', async ({ page, PaginationPO, snapshot, setView }) => {
  await page.goto('/pagination/input');

  const pagination = PaginationPO.get();
  await snapshot.expect({ target: pagination.locatorRoot, padding: 10 });

  await setView({ theme: 'dark' });
  await snapshot.expect({ target: pagination.locatorRoot, padding: 10 });

  await setView({ theme: 'light', rtl: true });
  await snapshot.expect({ target: pagination.locatorRoot, padding: 10 });
});

test('input focus screenshot', async ({ page, PaginationPO, snapshot }) => {
  await page.goto('/pagination/input');

  const pagination = PaginationPO.get();
  await snapshot.expectForStates(pagination.locatorRoot.locator('input'), ['focus'], {
    target: pagination.locatorRoot,
    padding: 10,
    suffix: 'input'
  });
});

test('input axe and a11y snapshot @non-legacy', async ({ page, axe, snapshot, setView }) => {
  await setView({ media: 'md' });
  await page.goto('/pagination/input');
  await axe();
  await setView({ media: 'md', theme: 'dark' });
  await axe();
  await snapshot.expectA11y();
});
