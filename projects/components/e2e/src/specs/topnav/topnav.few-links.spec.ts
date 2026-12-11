import { test } from '../../test';

test(`few-links @legacy`, async ({ page, snapshot, setView }) => {
  for (const rtl of [false, true] as const) {
    for (const theme of ['light', 'dark'] as const) {
      for (const media of ['md', 'lg'] as const) {
        if (!rtl || theme === 'light') {
          await setView({ rtl, theme, media });
          await page.goto('/topnav/few-links');

          await snapshot.expect();
        }
      }
    }
  }
});

test(`few-links axe and a11y snapshot @legacy`, async ({ page, axe, snapshot, setView }) => {
  await page.goto('/topnav/few-links');
  await snapshot.expectA11y();
  await axe();
  await setView({ theme: 'dark' });
  await axe();
});

test(`toggle states @legacy`, async ({ page, snapshot, setView, TopnavPO }) => {
  await setView({ rtl: false, theme: 'light', media: 'md' });
  await page.goto('/topnav/few-links');

  const topnavPO = TopnavPO.get();
  await snapshot.expectForStates(topnavPO.toggle, ['focus', 'hover', 'active', 'focus:hover'], {
    suffix: 'toggle'
  });
});

test(`nav link states @legacy`, async ({ page, snapshot, setView, TopnavPO }) => {
  await setView({ rtl: false, theme: 'light', media: 'lg' });
  await page.goto('/topnav/few-links');

  const topnavPO = TopnavPO.get();
  await snapshot.expectForStates(topnavPO.navLinks.first(), ['focus', 'hover', 'active', 'focus:hover'], {
    suffix: 'nav-link-not-active'
  });
  await snapshot.expectForStates(topnavPO.navLinks.nth(1), ['focus', 'hover', 'active', 'focus:hover'], {
    suffix: 'nav-link-active'
  });
});
