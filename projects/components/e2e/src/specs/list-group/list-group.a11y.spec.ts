import { test } from '../../test';

// Shared routes exist in both projects with the same name; the others are specific to one implementation.
const routes = [
  { name: 'basic' },
  { name: 'button' },
  { name: 'flush', tag: ' @legacy' },
  { name: 'sizes', tag: ' @legacy' },
  { name: 'custom', tag: ' @legacy' },
  { name: 'borderless', tag: ' @non-legacy' },
  { name: 'card', tag: ' @non-legacy' },
  { name: 'structured', tag: ' @non-legacy' }
];

for (const { name, tag = '' } of routes) {
  test(`${name} a11y${tag}`, async ({ page, axe, snapshot, setView }) => {
    await setView({ media: 'md' });
    await page.goto(`/list-group/${name}`);
    await snapshot.expectA11y(undefined, { suffix: name });
    await axe();

    await setView({ theme: 'dark' });
    await axe();
  });
}
