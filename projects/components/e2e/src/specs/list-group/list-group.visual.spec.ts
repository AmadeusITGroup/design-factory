import { test } from '../../test';

type Route = { name: string; dark?: boolean; tag?: string };

// Shared routes exist in both projects with the same name; the others are specific to one implementation.
const routes: Route[] = [
  { name: 'basic' },
  { name: 'button', dark: true },
  { name: 'flush', tag: ' @legacy' },
  { name: 'sizes', tag: ' @legacy' },
  { name: 'custom', dark: true, tag: ' @legacy' },
  { name: 'borderless', tag: ' @non-legacy' },
  { name: 'card', tag: ' @non-legacy' },
  { name: 'structured', dark: true, tag: ' @non-legacy' }
];

for (const { name, dark, tag = '' } of routes) {
  test(`${name} screenshots${tag}`, async ({ page, snapshot, setView, legacy }) => {
    for (const theme of dark ? (['light', 'dark'] as const) : (['light'] as const)) {
      await setView({ theme, media: legacy ? 'md' : 'xs' });
      await page.goto(`/list-group/${name}`);
      await snapshot.expect({ target: page.locator('#container'), suffix: name });
    }
  });
}

for (const { name, tag = '' } of [{ name: 'basic' }, { name: 'button' }, { name: 'structured', tag: ' @non-legacy' }]) {
  test(`${name} rtl screenshot${tag}`, async ({ page, snapshot, setView, legacy }) => {
    await setView({ theme: 'light', media: legacy ? 'md' : 'xs', rtl: true });
    await page.goto(`/list-group/${name}`);
    await snapshot.expect({ target: page.locator('#container'), suffix: name });
  });
}
