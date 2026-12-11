import { test } from '../../test';

test('basic screenshots', async ({ page, PaginationPO, snapshot, setView }) => {
  await page.goto('/pagination/basic');

  const pagination = PaginationPO.get();
  await snapshot.expect({ target: pagination.locatorRoot, padding: 10 });

  await setView({ theme: 'dark' });
  await snapshot.expect({ target: pagination.locatorRoot, padding: 10 });

  await setView({ theme: 'light', rtl: true });
  await snapshot.expect({ target: pagination.locatorRoot, padding: 10 });
});

test('basic state screenshots', async ({ page, PaginationPO, snapshot }) => {
  await page.goto('/pagination/basic');

  const pagination = PaginationPO.get();
  const targets = [
    { locator: pagination.previousButton, suffix: 'previous' },
    { locator: pagination.pageLink('1'), suffix: 'page1' },
    { locator: pagination.activePage, suffix: 'active-page' }
  ];

  for (const target of targets) {
    await snapshot.expect({ target: pagination.locatorRoot, padding: 10, suffix: `${target.suffix}-normal` });
    await snapshot.expectForStates(target.locator, ['hover', 'focus', 'focus:hover', 'active'], {
      target: pagination.locatorRoot,
      padding: 10,
      suffix: target.suffix
    });
  }
});

test('boundary links screenshots', async ({ page, PaginationPO, snapshot, setView }) => {
  await page.goto('/pagination/basic?boundaryLinks=true');

  const pagination = PaginationPO.get();
  await snapshot.expect({ target: pagination.locatorRoot, padding: 10, suffix: 'boundary-links' });

  await setView({ theme: 'dark' });
  await snapshot.expect({ target: pagination.locatorRoot, padding: 10, suffix: 'boundary-links' });

  await setView({ theme: 'light', rtl: true });
  await snapshot.expect({ target: pagination.locatorRoot, padding: 10, suffix: 'boundary-links' });
});

test('ellipses screenshots', async ({ page, PaginationPO, snapshot, setView }) => {
  await page.goto('/pagination/basic?collectionSize=100');

  const pagination = PaginationPO.get();
  await snapshot.expect({ target: pagination.locatorRoot, padding: 10, suffix: 'ellipses' });

  await setView({ theme: 'dark' });
  await snapshot.expect({ target: pagination.locatorRoot, padding: 10, suffix: 'ellipses' });

  await setView({ theme: 'light', rtl: true });
  await snapshot.expect({ target: pagination.locatorRoot, padding: 10, suffix: 'ellipses' });
});

test('basic axe and a11y snapshot @non-legacy', async ({ page, axe, snapshot, setView }) => {
  await setView({ media: 'md' });
  await page.goto('/pagination/basic');
  await axe();
  await setView({ media: 'md', theme: 'dark' });
  await axe();
  await snapshot.expectA11y();
});
