import { test } from '../../test';

const themes = ['light', 'dark'] as const;
const states = ['hover', 'focus', 'focus:hover', 'active'] as const;

// Angular links are only covered for the visited state, on their own route
const cases = [
  { group: 'list-group-links', item: 'a', suffix: 'links', tag: ' @legacy' },
  { group: 'list-group-buttons', item: 'button', suffix: 'buttons', tag: '' }
];

for (const { group, item, suffix, tag } of cases) {
  test(`${suffix} item states${tag}`, async ({ page, snapshot, setView, legacy }) => {
    await page.goto('/list-group/button');
    const items = page.locator(`#${group} ${item}`);

    for (const theme of themes) {
      await setView({ theme, media: legacy ? 'md' : 'xs' });
      // item 0 is the selected (active) one, item 1 is a regular one
      await snapshot.expectForStates(items.nth(1), [...states], { target: page.locator(`#${group}`), suffix });
      await snapshot.expectForStates(items.nth(0), [...states], {
        target: page.locator(`#${group}`),
        suffix: `${suffix}-activeItem`
      });
    }
  });
}

test('visited link item states @non-legacy', async ({ page, snapshot, setView }) => {
  await setView({ theme: 'light', media: 'xs' });
  await page.goto('/list-group/link');
  const group = page.locator('#list-group-links');
  const items = group.locator('a');

  // Browsers hide :visited from scripts, so it is forced through CDP
  await snapshot.withVisitedState(items.nth(1), async () => {
    await snapshot.expect({ target: group, suffix: 'links-visited' });
    await snapshot.expectForStates(items.nth(1), ['hover'], { target: group, suffix: 'links-visited' });
  });
  await snapshot.withVisitedState(items.nth(0), async () => {
    await snapshot.expect({ target: group, suffix: 'links-activeItem-visited' });
  });
});

// Structured content only differs on press: the description takes the item foreground color
test('structured item pressed state @non-legacy', async ({ page, snapshot, setView }) => {
  await page.goto('/list-group/structured');
  const group = page.locator('#list-group-buttons');

  for (const theme of themes) {
    await setView({ theme, media: 'xs' });
    await snapshot.expectForStates(group.locator('button').nth(1), ['active'], {
      target: group,
      suffix: 'structured-buttons'
    });
  }
});
