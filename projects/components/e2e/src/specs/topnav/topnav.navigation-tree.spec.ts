import { expect } from '@playwright/test';
import { test } from '../../test';

function getHeight(media: 'xs' | 'md' | 'lg' | 'xl', manyLinks = false, dropdown = false) {
  if (media === 'lg' && manyLinks) {
    return 300;
  }
  if (media === 'md') {
    return 160;
  }
  if (media === 'xs') {
    return 110;
  }
  if (media === 'xl' && dropdown) {
    return 180;
  }
  if (media === 'xl' && !manyLinks) {
    return 220;
  }
  if (!manyLinks) {
    return 300;
  }
  return 360;
}

test('fragment navigation scrolls the content without shifting the app container @non-legacy', async ({
  page,
  setView
}) => {
  await setView({ media: 'xl', height: 600 });
  await page.goto('/topnav/navigation-tree?fragmentDemo=true');

  const heading = page.getByRole('heading', { name: 'Fragment heading' });
  await expect(heading).not.toBeInViewport();
  await page.getByRole('link', { name: 'Jump to heading' }).click();
  await expect(heading).toBeInViewport();
  await expect
    .poll(() => page.getByRole('main').evaluate((main) => Math.abs(innerHeight - main.getBoundingClientRect().bottom)))
    .toBeLessThan(1);
});

test(`navigation tree @non-legacy`, async ({ page, snapshot, setView, TopnavPO }) => {
  const topnavPO = TopnavPO.get();
  const snapshotRoute = '/topnav/navigation-tree?disableInitialDesktopAutoScroll=true';
  const activeSidenavGroup = page.getByRole('button', { name: 'Features' });

  for (const rtl of [false, true] as const) {
    for (const media of ['xs', 'md', 'lg', 'xl'] as const) {
      await setView({ rtl, media, height: getHeight(media) });
      await page.goto(snapshotRoute);
      await snapshot.expect();
      if (media !== 'xl') {
        await setView({ height: getHeight(media, true) });
        await page.goto(`${snapshotRoute}&manyLinks=true`);
        await snapshot.expect({ suffix: 'many-links' });
      }
      if (media === 'xl') {
        await setView({ height: getHeight(media, false, true) });
        await page.goto(`${snapshotRoute}&dropdown=true`);
        await topnavPO.dropdowns.first().click();
        await snapshot.expect({ suffix: 'dropdown' });
        await topnavPO.dropdowns.first().click();
      }
      if (media === 'lg') {
        await setView({ height: getHeight(media, true, true) });
        await page.goto(`${snapshotRoute}&manyLinks=true&dropdown=true`);
        await topnavPO.dropdowns.first().click();
        await snapshot.expect({ suffix: 'many-links-dropdown' });
        await topnavPO.dropdowns.first().click();
      }
    }
  }

  await setView({ rtl: false, theme: 'dark', media: 'lg', height: getHeight('lg') });
  // Let the resize expose the full sidenav before changing out of dropdown mode.
  await expect(activeSidenavGroup).toHaveAttribute('aria-expanded', 'true');
  await page.goto(snapshotRoute);
  await expect(activeSidenavGroup).toHaveAttribute('aria-expanded', 'true');
  await snapshot.expect();
  await setView({ media: 'lg', height: getHeight('lg', true) });
  await page.goto(`${snapshotRoute}&manyLinks=true`);
  await snapshot.expect({ suffix: 'many-links' });
});

test(`navigation tree axe and a11y snapshot @non-legacy`, async ({ page, axe, snapshot, setView, TopnavPO }) => {
  const topnavPO = TopnavPO.get();

  await setView({ media: 'xl' });
  await page.goto('/topnav/navigation-tree');
  await axe();
  await snapshot.expectA11y(undefined, { suffix: 'xl' });
  await page.goto('/topnav/navigation-tree?dropdown=true');
  await topnavPO.dropdowns.first().click();
  await axe({ ignoreIncomplete: ['aria-valid-attr-value'] });
  await snapshot.expectA11y(undefined, { suffix: 'xl-dropdown' });
  await topnavPO.dropdowns.first().click();
  await setView({ media: 'md' });
  await topnavPO.toggle.click();
  await axe();
  await snapshot.expectA11y(undefined, { suffix: 'md-drawer-expanded' });
});

test(`navigation tree many links axe and a11y snapshot @non-legacy`, async ({
  page,
  axe,
  snapshot,
  setView,
  TopnavPO
}) => {
  const topnavPO = TopnavPO.get();

  await setView({ media: 'lg' });
  await page.goto('/topnav/navigation-tree?manyLinks=true');
  await axe();
  await snapshot.expectA11y(undefined, { suffix: 'many-links-lg' });
  await page.goto('/topnav/navigation-tree?manyLinks=true&dropdown=true');
  await topnavPO.dropdowns.first().click();
  await axe({ ignoreIncomplete: ['aria-valid-attr-value'] });
  await snapshot.expectA11y(undefined, { suffix: 'many-links-lg-dropdown' });
  await topnavPO.dropdowns.first().click();
  await setView({ media: 'md' });
  await topnavPO.toggle.click();
  await axe();
  await snapshot.expectA11y(undefined, { suffix: 'many-links-md-drawer-expanded' });
});

test(`navigation tree keeps the topnav usable above the sidenav overlay @non-legacy`, async ({
  page,
  setView,
  TopnavPO,
  SidenavPO
}) => {
  const topnavPO = TopnavPO.get();
  const sidenavLink = SidenavPO.get().sidenavLink.first();

  await setView({ media: 'md' });
  await page.goto('/topnav/navigation-tree');

  await topnavPO.toggle.click();
  await expect(sidenavLink).toBeVisible();
  // the topnav is not inert: its toggle can be focused and used with the keyboard
  await topnavPO.toggle.focus();
  await expect(topnavPO.toggle).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(sidenavLink).toBeHidden();

  await topnavPO.toggle.click();
  await expect(sidenavLink).toBeVisible();
  // the click reaches the toggle instead of falling through to the backdrop
  await topnavPO.toggle.click();
  await expect(sidenavLink).toBeHidden();
});
