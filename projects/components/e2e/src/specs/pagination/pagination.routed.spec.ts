import { expect } from '@playwright/test';
import { test } from '../../test';

test('routed screenshots @non-legacy', async ({ page, PaginationPO, snapshot, setView }) => {
  await page.goto('/pagination/routed');

  const pagination = PaginationPO.get();
  await snapshot.expect({ target: pagination.locatorRoot, padding: 10 });

  await setView({ theme: 'dark' });
  await snapshot.expect({ target: pagination.locatorRoot, padding: 10 });

  await setView({ theme: 'light', rtl: true });
  await snapshot.expect({ target: pagination.locatorRoot, padding: 10 });
});

test('routed state screenshots @non-legacy', async ({ page, PaginationPO, snapshot }) => {
  await page.goto('/pagination/routed?page=2');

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

test('routed boundary links screenshots @non-legacy', async ({ page, PaginationPO, snapshot, setView }) => {
  await page.goto('/pagination/routed?boundaryLinks=true');

  const pagination = PaginationPO.get();
  await snapshot.expect({ target: pagination.locatorRoot, padding: 10, suffix: 'boundary-links' });

  await setView({ theme: 'dark' });
  await snapshot.expect({ target: pagination.locatorRoot, padding: 10, suffix: 'boundary-links' });

  await setView({ theme: 'light', rtl: true });
  await snapshot.expect({ target: pagination.locatorRoot, padding: 10, suffix: 'boundary-links' });
});

test('routed ellipses screenshots @non-legacy', async ({ page, PaginationPO, snapshot, setView }) => {
  await page.goto('/pagination/routed?collectionSize=100');

  const pagination = PaginationPO.get();
  await snapshot.expect({ target: pagination.locatorRoot, padding: 10, suffix: 'ellipses' });

  await setView({ theme: 'dark' });
  await snapshot.expect({ target: pagination.locatorRoot, padding: 10, suffix: 'ellipses' });

  await setView({ theme: 'light', rtl: true });
  await snapshot.expect({ target: pagination.locatorRoot, padding: 10, suffix: 'ellipses' });
});

test('basic axe and a11y snapshot @non-legacy', async ({ page, axe, snapshot, setView }) => {
  await setView({ media: 'md' });
  await page.goto('/pagination/routed');
  await axe();
  await setView({ media: 'md', theme: 'dark' });
  await axe();
  await snapshot.expectA11y();
});

test('page from the URL query parameter is enabled @non-legacy', async ({ page, PaginationPO }) => {
  await page.goto('/pagination/routed?page=3');

  await expect(PaginationPO.get().pageLink('3')).toBeEnabled();

  await page.goto('/pagination/routed?page=5');
  await expect(PaginationPO.get().pageLink('5')).toBeEnabled();

  await page.goto('/pagination/routed?page=0');
  await expect(PaginationPO.get().pageLink('1')).toBeEnabled();

  await page.goto('/pagination/routed?page=100');
  await expect(PaginationPO.get().pageLink('5')).toBeEnabled();
});
