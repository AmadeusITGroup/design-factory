import { expect } from '@playwright/test';
import type { State } from '@design-factory/playwright-testing';
import { test } from '../../test';

const linkStates: State[] = ['focus', 'hover', 'active', 'focus:hover'];

test('status icons rendering @non-legacy', async ({ page, snapshot, setView, ScrollspyPO }) => {
  await setView({ media: 'md' });
  await page.goto('/scrollspy/status');

  const scrollspy = ScrollspyPO.get();
  const menu = scrollspy.locatorRoot.locator('df-scrollspy-menu');
  await expect(scrollspy.navLinks).toHaveCount(5);

  // Only the two items with a status carry an icon.
  await expect(scrollspy.locatorRoot.locator('.df-scrollspy-item-warning')).toHaveCount(1);
  await expect(scrollspy.locatorRoot.locator('.df-scrollspy-item-error')).toHaveCount(1);

  // Whole scrollspy: light, dark, and light RTL.
  await snapshot.expect({ target: menu });

  await setView({ media: 'md', theme: 'dark' });
  await snapshot.expect({ target: menu });

  await setView({ media: 'md', theme: 'light', rtl: true });
  await snapshot.expect({ target: menu });
  await setView({ rtl: false });
});

test('status entry states @non-legacy', async ({ page, snapshot, setView, ScrollspyPO }) => {
  for (const theme of ['light', 'dark'] as const) {
    await setView({ media: 'md', theme });
    await page.goto('/scrollspy/status');

    const scrollspy = ScrollspyPO.get();
    // Item 2 (warning) and Item 3-1 (error) are the two entries carrying a status.
    const warningLink = scrollspy.navLinks.nth(1);
    const errorLink = scrollspy.navLinks.nth(3);

    await snapshot.expect({ target: warningLink, suffix: 'warning-navlink-normal', padding: 10 });
    await snapshot.expectForStates(warningLink, linkStates, {
      target: warningLink,
      suffix: 'warning-navlink',
      padding: 10
    });

    await snapshot.expect({ target: errorLink, suffix: 'error-navlink-normal', padding: 10 });
    await snapshot.expectForStates(errorLink, linkStates, {
      target: errorLink,
      suffix: 'error-navlink',
      padding: 10
    });
  }
});

test('status axe and a11y snapshot @non-legacy', async ({ page, axe, setView, snapshot, ScrollspyPO }) => {
  await page.goto('/scrollspy/status');

  const scrollspy = ScrollspyPO.get();
  // The icons are decorative: the status reaches assistive technologies through the item name only.
  await expect(scrollspy.navLinks.nth(1)).toHaveAccessibleName('Item 2 Warning');
  await expect(scrollspy.navLinks.nth(3)).toHaveAccessibleName('Item 3-1 2 invalid fields');
  await expect(scrollspy.navLinks.nth(0)).toHaveAccessibleName('Item 1');
  await expect(scrollspy.locatorRoot.locator('.df-scrollspy-item-warning')).toHaveAttribute('aria-hidden', 'true');

  await axe({ selector: 'df-scrollspy-menu' });
  await setView({ theme: 'dark' });
  await axe({ selector: 'df-scrollspy-menu' });
  await snapshot.expectA11y(ScrollspyPO.get());
});
