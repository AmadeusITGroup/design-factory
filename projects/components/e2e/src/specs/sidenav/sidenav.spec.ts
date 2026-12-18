import { expect } from '@playwright/test';
import { test } from '../../test';

for (const rtl of [false, true] as const) {
  for (const media of ['xs', 'md', 'lg'] as const) {
    test(`sidenav light  ${media} ${rtl ? '-rtl' : ''} @non-legacy`, async ({ page, snapshot, setView }) => {
      await setView({ rtl, media, height: 300 });
      await page.goto(`sidenav/basic?resizable=true&searchable=true&collapsible=true`);

      await snapshot.expect();
    });
  }
}

test(`sidenav dark @non-legacy`, async ({ page, snapshot, setView }) => {
  await setView({ media: 'lg', height: 300, theme: 'dark' });
  await page.goto(`sidenav/basic?resizable=true&searchable=true&collapsible=true`);
  await snapshot.expect();
});

test(`sidenav input @non-legacy`, async ({ page, snapshot, setView }) => {
  await setView({ media: 'lg', height: 800 });
  await page.goto(`sidenav/input`);
  await snapshot.expect({ suffix: 'input' });
});

test(`sidenav input hides external link pseudo-icon when minimized @non-legacy`, async ({
  page,
  setView,
  SidenavPO,
  TopnavPO
}) => {
  await setView({ media: 'lg', height: 800 });
  await page.goto(`sidenav/input`);

  const topnavPO = TopnavPO.get();
  const sidenavPO = SidenavPO.get();
  const externalLink = sidenavPO.locatorRoot.getByRole('link', { name: 'Root Link External' }).first();

  const expandedAfterContent = await externalLink.evaluate((element) => getComputedStyle(element, '::after').content);
  expect(expandedAfterContent).not.toBe('none');

  await topnavPO.toggle.click();

  await expect(sidenavPO.locatorRoot).toHaveClass(/df-sidenav-minimized/);

  await expect
    .poll(async () => externalLink.evaluate((element) => getComputedStyle(element, '::after').content))
    .toBe('none');

  const minimizedAfterContent = await externalLink.evaluate((element) => getComputedStyle(element, '::after').content);
  expect(minimizedAfterContent).toBe('none');
});

test(`sidenav axe and a11y snapshot @non-legacy`, async ({ page, axe, snapshot, setView }) => {
  await setView({ media: 'lg', height: 300 });
  await page.goto(`sidenav/basic?resizable=true&searchable=true&collapsible=true`);
  await snapshot.expectA11y();
  await axe();
  await setView({ theme: 'dark' });
  await axe();
});

for (const theme of ['light', 'dark'] as const) {
  test(`sidenav ${theme} item states @non-legacy`, async ({ page, snapshot, setView, SidenavPO }) => {
    await setView({ rtl: false, theme, media: 'xl', height: 350 });
    await page.goto(`sidenav/basic?resizable=true&searchable=true&collapsible=true`);

    const sidenavPO = SidenavPO.get();
    await snapshot.expectForStates(sidenavPO.sidenavButton.first(), ['focus', 'hover', 'active', 'focus:hover'], {
      suffix: 'sidenav-item',
      target: sidenavPO.drawerContent
    });
    await snapshot.expectForStates(sidenavPO.sidenavLink.nth(1), ['focus', 'hover', 'active', 'focus:hover'], {
      suffix: 'sidenav-link',
      target: sidenavPO.drawerContent
    });

    await sidenavPO.collapseButton.click();
    // The tooltip of the collapsed items overlaps the drawer edge, it is covered by its own screenshot test
    await page.addStyleTag({ content: '.df-tooltip-window { display: none !important; }' });

    await snapshot.expectForStates(sidenavPO.sidenavButton.first(), ['focus', 'hover', 'active', 'focus:hover'], {
      suffix: 'collapsed-sidenav-item',
      target: sidenavPO.drawerContent
    });
    await snapshot.expectForStates(sidenavPO.sidenavLink.nth(1), ['focus', 'hover', 'active', 'focus:hover'], {
      suffix: 'collapsed-sidenav-link',
      target: sidenavPO.drawerContent
    });
  });
}

test(`sidenav should resize with keyboard @non-legacy`, async ({ page, setView, SidenavPO }) => {
  await setView({ media: 'lg', height: 300 });
  await page.goto(`sidenav/basic?resizable=true&searchable=true&collapsible=true`);

  const sidenavPO = SidenavPO.get();
  const drawerWidth = async () => (await sidenavPO.drawerContent.boundingBox())!.width;

  const originalWidth = await drawerWidth();
  await sidenavPO.resizeButton.focus();
  await expect(sidenavPO.resizeButton).toBeFocused();

  await sidenavPO.resizeButton.press('ArrowRight');
  expect(await drawerWidth(), 'should not be resized at maximum size').toBe(originalWidth);

  await sidenavPO.resizeButton.press('ArrowLeft');
  expect(await drawerWidth()).toBe(originalWidth - 10);

  await sidenavPO.resizeButton.press('ArrowRight');
  expect(await drawerWidth()).toBe(originalWidth);
});

test(`minimized sidenav should stay minimized when resized towards its minimum size @non-legacy`, async ({
  page,
  setView,
  SidenavPO
}) => {
  await setView({ media: 'lg', height: 300 });
  await page.goto(`sidenav/basic?resizable=true&searchable=true&collapsible=true`);

  const sidenavPO = SidenavPO.get();
  await sidenavPO.collapseButton.click();
  await expect(sidenavPO.locatorRoot).toHaveClass(/df-sidenav-minimized/);
  const minimizedWidth = (await sidenavPO.drawerContent.boundingBox())!.width;

  await sidenavPO.resizeButton.focus();
  await sidenavPO.resizeButton.press('ArrowLeft');
  await expect(sidenavPO.locatorRoot).toHaveClass(/df-sidenav-minimized/);
  expect((await sidenavPO.drawerContent.boundingBox())!.width).toBe(minimizedWidth);

  const resizeBox = (await sidenavPO.resizeButton.boundingBox())!;
  const x = resizeBox.x + resizeBox.width / 2;
  const y = resizeBox.y + resizeBox.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x - 20, y, { steps: 2 });
  await page.mouse.up();
  await expect(sidenavPO.locatorRoot).toHaveClass(/df-sidenav-minimized/);
  expect((await sidenavPO.drawerContent.boundingBox())!.width).toBe(minimizedWidth);
});

test(`minimized sidenav should keep growing while the arrow key is held @non-legacy`, async ({
  page,
  setView,
  SidenavPO
}) => {
  await setView({ media: 'lg', height: 300 });
  await page.goto(`sidenav/basic?resizable=true&searchable=true&collapsible=true`);

  const sidenavPO = SidenavPO.get();
  const drawerWidth = async () => (await sidenavPO.drawerContent.boundingBox())!.width;
  await sidenavPO.collapseButton.click();
  await expect(sidenavPO.locatorRoot).toHaveClass(/df-sidenav-minimized/);
  const minimizedWidth = await drawerWidth();

  await sidenavPO.resizeButton.focus();
  // a held key sends repeated keydown events (repeat: true) before a single keyup
  await page.keyboard.down('ArrowRight');
  // the resize start makes the sidenav leave its minimized layout
  await expect(sidenavPO.locatorRoot).not.toHaveClass(/df-sidenav-minimized/);
  const widthAfterFirstStep = await drawerWidth();
  expect(widthAfterFirstStep).toBeGreaterThan(minimizedWidth);

  // the following auto-repeats keep growing the sidenav, even though the first step was clamped by the minimized layout
  await page.keyboard.down('ArrowRight');
  await page.keyboard.down('ArrowRight');
  await page.keyboard.up('ArrowRight');
  expect(await drawerWidth()).toBe(widthAfterFirstStep + 20);
});

test(`sidenav resize handle should be focused on click and resizable with keyboard @non-legacy`, async ({
  page,
  setView,
  SidenavPO
}) => {
  await setView({ media: 'lg', height: 300 });
  await page.goto(`sidenav/basic?resizable=true&searchable=true&collapsible=true`);

  const sidenavPO = SidenavPO.get();
  const drawerWidth = async () => (await sidenavPO.drawerContent.boundingBox())!.width;
  const originalWidth = await drawerWidth();

  const hasFocusRing = () => sidenavPO.resizeButton.evaluate((element) => element.matches(':focus-visible'));

  await sidenavPO.resizeButton.click();
  await expect(sidenavPO.resizeButton).toBeFocused();
  expect(await hasFocusRing(), 'a click should not show the focus ring').toBe(false);
  expect(await drawerWidth(), 'a click without move should not resize').toBe(originalWidth);

  await page.keyboard.press('ArrowLeft');
  expect(await drawerWidth()).toBe(originalWidth - 10);
  await expect(sidenavPO.resizeButton).toBeFocused();
  expect(await hasFocusRing(), 'a keyboard resize should show the focus ring').toBe(true);

  await sidenavPO.resizeButton.click();
  await expect(sidenavPO.resizeButton).toBeFocused();
  expect(await hasFocusRing(), 'a click after a keyboard resize should hide the focus ring').toBe(false);

  // a click on the splitter next to the trigger also focuses the trigger, never the splitter itself
  await page.locator('body').click({ position: { x: 600, y: 10 } });
  const splitter = page.locator('.df-drawer-splitter');
  const splitterBox = (await splitter.boundingBox())!;
  await splitter.click({ position: { x: splitterBox.width / 2, y: 5 } });
  await expect(sidenavPO.resizeButton).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(sidenavPO.resizeButton).toBeFocused();
  expect(await hasFocusRing()).toBe(true);
});

test(`sidenav search should not resize the drawer @non-legacy`, async ({ page, setView, SidenavPO }) => {
  await setView({ media: 'lg', height: 300 });
  await page.goto(`sidenav/basic?resizable=true&searchable=true&collapsible=true`);

  const sidenavPO = SidenavPO.get();
  const originalWidth = (await sidenavPO.drawerContent.boundingBox())!.width;

  await page.getByRole('searchbox', { name: 'Search' }).fill('Active');

  await expect.poll(async () => (await sidenavPO.drawerContent.boundingBox())!.width).toBe(originalWidth);
});
