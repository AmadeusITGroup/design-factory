import { test } from '../../test';
import { drawerPositions } from './drawer.demo.helper';

for (const rtl of [false, true] as const) {
  for (const position of drawerPositions) {
    test(`drawer light overlay ${position} ${rtl ? '-rtl' : ''} @non-legacy`, async ({
      page,
      snapshot,
      setView,
      DrawerPO
    }) => {
      await setView({ rtl, media: 'lg', height: 400 });
      await page.goto(`drawer/overlay?position=${position}`);
      await DrawerPO.get().waitUntilOpen();

      await snapshot.expect({
        suffix: `overlay-${position}-open`,
        fullViewport: true
      });
    });
  }
}

test(`drawer dark overlay inline-start @non-legacy`, async ({ page, snapshot, setView, DrawerPO }) => {
  await setView({ media: 'lg', theme: 'dark', height: 400 });
  await page.goto('drawer/overlay?position=inline-start');
  await DrawerPO.get().waitUntilOpen();

  await snapshot.expect({
    suffix: `overlay-inline-start-open`,
    fullViewport: true
  });
});

for (const theme of ['light', 'dark'] as const) {
  test(`drawer axe and a11y snapshot overlay ${theme} @non-legacy`, async ({
    page,
    DrawerPO,
    snapshot,
    setView,
    axe
  }) => {
    await setView({ media: 'lg', theme, height: 400 });
    await page.goto('drawer/overlay?position=inline-start');
    const drawer = DrawerPO.get();
    await drawer.waitUntilOpen();
    await snapshot.expectA11y(drawer, { suffix: `overlay-${theme}-a11y` });
    await axe();
  });
}
