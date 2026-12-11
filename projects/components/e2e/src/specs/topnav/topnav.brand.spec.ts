import { test } from '../../test';

test(`brand`, async ({ page, snapshot, setView }) => {
  for (const rtl of [false, true] as const) {
    for (const theme of ['light', 'dark'] as const) {
      for (const media of ['xs', 'sm'] as const) {
        if (!rtl || theme === 'light') {
          await setView({ rtl, theme, media, height: 120 });
          await page.goto('/topnav/brand');
          await snapshot.expect();
        }
      }
    }
  }
});

test(`brand axe and a11y snapshot`, async ({ page, axe, snapshot, setView }) => {
  await page.goto('/topnav/brand');
  await snapshot.expectA11y();
  await axe();
  await setView({ theme: 'dark' });
  await axe();
});

test(`brand product states`, async ({ page, snapshot, setView, TopnavPO }) => {
  await setView({ rtl: false, theme: 'light', media: 'sm', height: 120 });
  await page.goto('/topnav/brand');

  const topnavPO = TopnavPO.get();
  await snapshot.expectForStates(topnavPO.product, ['focus', 'hover', 'active', 'focus:hover'], {
    suffix: 'product'
  });
});

test(`brand module @non-legacy`, async ({ page, snapshot, setView }) => {
  for (const theme of ['light', 'dark'] as const) {
    await setView({ theme, media: 'sm', height: 120 });
    await page.goto('/topnav/brand?showModule=true');
    await snapshot.expect({ suffix: 'module' });
  }
});

test(`brand vector logo @non-legacy`, async ({ page, snapshot, setView }) => {
  for (const theme of ['light', 'dark'] as const) {
    await setView({ theme, media: 'sm', height: 120 });
    await page.goto('/topnav/brand?showVectorLogo=true');
    await snapshot.expect({ suffix: 'vector-logo' });
  }
});
