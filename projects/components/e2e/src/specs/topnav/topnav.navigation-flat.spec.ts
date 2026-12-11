import { test } from '../../test';

function getHeight(media: 'xs' | 'md' | 'lg' | 'xl', manyLinks = false) {
  // superheader mode
  if (manyLinks && (media === 'lg' || media === 'xl')) {
    return 210;
  }
  // drawer shown
  if (!manyLinks && media === 'lg') {
    return 270;
  }
  if (media === 'md') {
    return 160;
  }
  if (media === 'xs') {
    return 110;
  }
  return 140;
}

test(`navigation flat @non-legacy`, async ({ page, snapshot, setView }) => {
  for (const rtl of [false, true] as const) {
    for (const media of ['xs', 'md', 'lg', 'xl'] as const) {
      await setView({ rtl, media, height: getHeight(media) });
      await page.goto('/topnav/navigation-flat');
      await snapshot.expect();
      if (media !== 'xl') {
        await setView({ height: getHeight(media, true) });
        await page.goto('/topnav/navigation-flat?manyLinks=true');
        await snapshot.expect({ suffix: 'many-links' });
      }
    }
  }

  await setView({ rtl: false, theme: 'dark', media: 'xl', height: getHeight('xl') });
  await page.goto('/topnav/navigation-flat');
  await snapshot.expect();
  await setView({ media: 'lg', height: getHeight('lg', true) });
  await page.goto('/topnav/navigation-flat?manyLinks=true');
  await snapshot.expect({ suffix: 'many-links' });
});

test(`navigation flat axe and a11y snapshot @non-legacy`, async ({ page, axe, snapshot, setView, TopnavPO }) => {
  await setView({ media: 'xl' });
  await page.goto('/topnav/navigation-flat');
  await axe();
  await snapshot.expectA11y(undefined, { suffix: 'xl' });
  await setView({ media: 'lg' });
  await axe();
  await snapshot.expectA11y(undefined, { suffix: 'lg' });
  await setView({ media: 'md' });
  await TopnavPO.get().toggle.click();
  await axe();
  await snapshot.expectA11y(undefined, { suffix: 'md-drawer-expanded' });
});

test(`navigation flat many links axe and a11y snapshot @non-legacy`, async ({
  page,
  axe,
  snapshot,
  setView,
  TopnavPO
}) => {
  await setView({ media: 'lg' });
  await page.goto('/topnav/navigation-flat?manyLinks=true');
  await axe();
  await snapshot.expectA11y(undefined, { suffix: 'many-links-lg' });
  await setView({ media: 'md' });
  await TopnavPO.get().toggle.click();
  await axe();
  await snapshot.expectA11y(undefined, { suffix: 'many-links-md-drawer-expanded' });
});

for (const theme of ['light', 'dark'] as const) {
  test(`navigation flat ${theme} link states @non-legacy`, async ({ page, snapshot, setView, TopnavPO }) => {
    await setView({ rtl: false, theme, media: 'xl', height: getHeight('xl') });
    await page.goto('/topnav/navigation-flat');

    const topnavPO = TopnavPO.get();
    await snapshot.expectForStates(topnavPO.navLinks.first(), ['focus', 'hover', 'active', 'focus:hover'], {
      suffix: 'nav-link'
    });
    await snapshot.expectForStates(topnavPO.navLinks.nth(1), ['focus', 'hover', 'active', 'focus:hover'], {
      suffix: 'nav-link-active'
    });
  });
}
