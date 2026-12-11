import { expect } from '@playwright/test';
import type { State } from '@design-factory/playwright-testing';
import { test } from '../../test';

const linkStates: State[] = ['focus', 'hover', 'active', 'focus:hover'];

test('basic rendering and navigation', async ({ legacy, page, snapshot, setView, ScrollspyPO }) => {
  await setView({ media: legacy ? 'lg' : 'md' });
  await page.goto('/scrollspy/basic');

  const scrollspy = ScrollspyPO.get();
  const menu = legacy
    ? scrollspy.locatorRoot.locator('nav').first()
    : scrollspy.locatorRoot.locator('df-scrollspy-menu');
  await expect(scrollspy.navLinks).toHaveCount(7);
  await expect(scrollspy.activeNavLinks).toHaveCount(1);
  await expect(scrollspy.activeNavLinks).toHaveText('Item 1');
  await snapshot.expect({ target: menu });

  await scrollspy.navLinks.getByText('Item 1-2', { exact: true }).click();
  await scrollspy.expectScrolledTo('nested-1-2');
  await expect(scrollspy.activeNavLinks).toHaveText('Item 1-2');
});

test('active and inactive link states', async ({ legacy, page, snapshot, setView, ScrollspyPO }) => {
  for (const theme of ['light', 'dark'] as const) {
    await setView({ media: legacy ? 'lg' : 'md', theme });
    await page.goto('/scrollspy/basic');

    const scrollspy = ScrollspyPO.get();
    const activeLink = scrollspy.navLinks.getByText('Item 1', { exact: true });
    const inactiveLink = scrollspy.navLinks.getByText('Item 2', { exact: true });
    await expect(scrollspy.activeNavLinks).toHaveText('Item 1');
    await expect(inactiveLink).not.toHaveClass(/active/);

    await snapshot.expect({ target: activeLink, suffix: 'active-navlink-normal', padding: 10 });
    await snapshot.expectForStates(activeLink, linkStates, {
      target: activeLink,
      suffix: 'active-navlink',
      padding: 10
    });

    await snapshot.expect({ target: inactiveLink, suffix: 'inactive-navlink-normal', padding: 10 });
    await snapshot.expectForStates(inactiveLink, linkStates, {
      target: inactiveLink,
      suffix: 'inactive-navlink',
      padding: 10
    });
  }
});

test('basic axe and a11y snapshot', async ({ legacy, page, axe, setView, snapshot, ScrollspyPO }) => {
  await page.goto('/scrollspy/basic');
  await axe(
    legacy ? { selector: '.scrollspy-demo', ignoreIncomplete: ['color-contrast'] } : { selector: 'df-scrollspy-menu' }
  );
  await setView({ theme: 'dark' });
  await axe(
    legacy ? { selector: '.scrollspy-demo', ignoreIncomplete: ['color-contrast'] } : { selector: 'df-scrollspy-menu' }
  );
  await snapshot.expectA11y(ScrollspyPO.get());
});
