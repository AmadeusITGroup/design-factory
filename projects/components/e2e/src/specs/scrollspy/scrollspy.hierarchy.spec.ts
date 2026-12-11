import { expect } from '@playwright/test';
import { test } from '../../test';

/**
 * Covers the `nested` input. Activation is an exact match on the active fragment, so only the item that
 * owns it is highlighted - a top level entry stays in its default state while one of the entries nested
 * below it is active. `nested` only controls the indentation.
 */
test('an active nested entry does not highlight the top level one @non-legacy', async ({
  page,
  setView,
  ScrollspyPO
}) => {
  await setView({ media: 'lg' });
  await page.goto('/scrollspy/hierarchy');

  const scrollspy = ScrollspyPO.get();

  // Top level item active on load.
  await expect(scrollspy.activeNavLinks).toHaveText(['Group 1']);

  await scrollspy.navLinks.getByText('Child 1-2', { exact: true }).click();
  await scrollspy.expectScrolledTo('child-1-2');
  await expect(scrollspy.activeNavLinks).toHaveText(['Child 1-2']);

  await scrollspy.navLinks.getByText('Child 2-1', { exact: true }).click();
  await scrollspy.expectScrolledTo('child-2-1');
  await expect(scrollspy.activeNavLinks).toHaveText(['Child 2-1']);
});

test('activating a top level entry does not highlight the nested ones @non-legacy', async ({
  page,
  setView,
  ScrollspyPO
}) => {
  await setView({ media: 'lg' });
  await page.goto('/scrollspy/hierarchy');

  const scrollspy = ScrollspyPO.get();

  await scrollspy.navLinks.getByText('Child 1-1', { exact: true }).click();
  await scrollspy.expectScrolledTo('child-1-1');
  await expect(scrollspy.activeNavLinks).toHaveText(['Child 1-1']);

  // Going back to the top level entry clears the nested highlight.
  await scrollspy.navLinks.getByText('Group 1', { exact: true }).click();
  await scrollspy.expectScrolledTo('group-1');
  await expect(scrollspy.activeNavLinks).toHaveText(['Group 1']);
});

test('items with nested set are rendered as indented entries @non-legacy', async ({ page, setView, ScrollspyPO }) => {
  await setView({ media: 'lg' });
  await page.goto('/scrollspy/hierarchy');

  const scrollspy = ScrollspyPO.get();

  // `nested` does not drive activation, it only indents the entry.
  await expect(scrollspy.locatorRoot.locator('.df-scrollspy-nested-item')).toHaveText([
    'Child 1-1',
    'Child 1-2',
    'Child 2-1'
  ]);
});
