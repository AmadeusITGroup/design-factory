import { expect } from '@playwright/test';
import { test } from '../../test';
import { devices } from '@playwright/test';

test.describe('sidenav minimize desktop @non-legacy', () => {
  test.beforeEach(async ({ setView }) => {
    await setView({ media: 'lg', height: 600 });
  });

  test('should show icons when minimized and navigate to active item on expand', async ({ page, SidenavPO }) => {
    await page.goto('sidenav/minimize');
    const sidenavPO = SidenavPO.get();

    // Sidenav starts expanded: active parent is open, active link is visible
    await expect(sidenavPO.itemCollapseElement.first()).not.toHaveClass(/df-sidenav-item-hidden/);
    await expect(sidenavPO.activeLink).toBeVisible();

    await sidenavPO.collapseButton.click();

    // Minimized: first-level icon buttons visible, labels removed from DOM, children collapsed
    await expect(sidenavPO.sidenavButton.first()).toBeVisible();
    await expect(sidenavPO.sidenavLabel.first()).not.toBeVisible();
    await expect(sidenavPO.itemCollapseElement.first()).toHaveClass(/df-sidenav-item-hidden/);

    await sidenavPO.collapseButton.click();

    // Active parent auto-expands via effect (hasActiveChildren && !isMinimized), active link visible
    await expect(sidenavPO.itemCollapseElement.first()).not.toHaveClass(/df-sidenav-item-hidden/);
    await expect(sidenavPO.activeLink).toBeVisible();
  });

  test('should collapse when dragging to minimum and show active item when dragging to expand', async ({
    page,
    SidenavPO
  }) => {
    await page.goto('sidenav/minimize');
    const sidenavPO = SidenavPO.get();

    // Sidenav starts expanded: active parent open, labels visible
    await expect(sidenavPO.itemCollapseElement.first()).not.toHaveClass(/df-sidenav-item-hidden/);

    let bbox = await sidenavPO.resizeButton.boundingBox();
    let handleX = bbox!.x + bbox!.width / 2;
    let handleY = bbox!.y + bbox!.height / 2;

    // Drag to x=0: size is clamped to 0 → size === 0 condition triggers minimizedChange(true)
    await page.mouse.move(handleX, handleY);
    await page.mouse.down();
    await page.mouse.move(0, handleY);
    await page.mouse.up();

    // Collapsed: first-level icon buttons visible, labels removed, children hidden
    await expect(sidenavPO.sidenavButton.first()).toBeVisible();
    await expect(sidenavPO.sidenavLabel.first()).not.toBeVisible();
    await expect(sidenavPO.itemCollapseElement.first()).toHaveClass(/df-sidenav-item-hidden/);

    // Drag right from minimized: resizingChangeHandler(true) fires first → _isMinimized=false
    bbox = await sidenavPO.resizeButton.boundingBox();
    handleX = bbox!.x + bbox!.width / 2;
    handleY = bbox!.y + bbox!.height / 2;

    await page.mouse.move(handleX, handleY);
    await page.mouse.down();
    await page.mouse.move(handleX + 200, handleY);

    await expect(sidenavPO.itemCollapseElement.first()).not.toHaveClass(/df-sidenav-item-hidden/);
    await expect(sidenavPO.activeLink).toBeVisible();

    await page.mouse.up();
  });

  test('sidenav minimized without icons screenshot', async ({ page, SidenavPO, snapshot }) => {
    await page.goto('sidenav/minimize-no-icons');
    const sidenavPO = SidenavPO.get();

    await sidenavPO.collapseButton.click();
    await expect(page.getByRole('button', { name: 'Search' })).toBeVisible();

    // move the mouse away so the toggle button hover state is not captured
    await page.mouse.move(500, 300);

    await snapshot.expect({ suffix: 'minimized-no-icons' });
  });

  test(`sidenav axe and a11y snapshot @non-legacy`, async ({ page, SidenavPO, axe, snapshot, setView }) => {
    await page.goto('sidenav/minimize');
    const sidenavPO = SidenavPO.get();

    await sidenavPO.collapseButton.click();
    await snapshot.expectA11y();
    await axe();
    await setView({ theme: 'dark' });
    await axe();
  });
});

test.describe('sidenav minimize mobile @non-legacy', () => {
  test.use({
    userAgent: devices['Pixel 7'].userAgent,
    isMobile: true,
    hasTouch: true
  });

  test.beforeEach(async ({ setView }) => {
    // Large screen so the sidenav is rendered inline (not hidden with d-none),
    // while the mobile user agent enables mobile navigation behavior.
    await setView({ media: 'lg', height: 600 });
  });

  test('navigate to active item when re-expanding on mobile', async ({ page, SidenavPO, TopnavPO }) => {
    await page.goto('sidenav/minimize');
    const sidenavPO = SidenavPO.get();
    const topnavPO = TopnavPO.get();

    // Starts expanded on mobile lg: labels visible, navigateToActiveItem called on init
    await expect(sidenavPO.sidenavLabel.first()).toBeVisible();
    await expect(sidenavPO.mobileHeaderBackButton).toBeVisible();
    await expect(sidenavPO.activeLink).toBeVisible();

    await topnavPO.toggle.click();

    // Minimized: icon buttons visible, labels gone, no navigation depth
    await expect(sidenavPO.sidenavButton.first()).toBeVisible();
    await expect(sidenavPO.sidenavLabel.first()).not.toBeVisible();
    await expect(sidenavPO.mobileHeaderBackButton).not.toBeVisible();

    await topnavPO.toggle.click();

    // Active parent is pushed onto navigation stack: back button and active link visible
    await expect(sidenavPO.mobileHeaderBackButton).toBeVisible();
    await expect(sidenavPO.activeLink).toBeVisible();
  });

  test('should show item children when clicking a minimized icon on mobile', async ({ page, SidenavPO }) => {
    await page.goto('sidenav/minimize');
    const sidenavPO = SidenavPO.get();

    // Starts expanded: collapse via the toggle button (rendered on lg screens)
    await sidenavPO.collapseButton.click();

    // Minimized: first-level icon buttons visible, labels not rendered
    await expect(sidenavPO.sidenavButton.first()).toBeVisible();
    await expect(sidenavPO.sidenavLabel.first()).not.toBeVisible();

    // Click the "Active parent" item icon while minimized:
    await sidenavPO.sidenavButton.first().click();

    // Sidenav expands to item's children: back button and labels now visible
    await expect(sidenavPO.mobileHeaderBackButton).toBeVisible();
    await expect(sidenavPO.sidenavLabel.first()).toBeVisible();
    await expect(sidenavPO.activeLink).toBeVisible();
  });

  test('should reset skipActiveItemNavigation when minimized and navigate to active on re-expand', async ({
    page,
    SidenavPO
  }) => {
    await page.goto('sidenav/minimize');
    const sidenavPO = SidenavPO.get();

    // Starts expanded: collapse
    await sidenavPO.collapseButton.click();
    await expect(sidenavPO.sidenavButton.first()).toBeVisible();
    await expect(sidenavPO.sidenavLabel.first()).not.toBeVisible();

    // Click the "Non active parent" icon while minimized: skipActiveItemNavigation is set to true
    // so navigateToActiveItem is skipped → non-active item's children are shown
    await sidenavPO.sidenavButton.nth(1).click();
    await expect(sidenavPO.mobileHeaderBackButton).toBeVisible();
    await expect(sidenavPO.activeLink).not.toBeVisible();

    // Minimize again: isMinimized() changes → skipActiveItemNavigation auto-resets to false
    await sidenavPO.collapseButton.click();
    await expect(sidenavPO.sidenavLabel.first()).not.toBeVisible();
    await expect(sidenavPO.mobileHeaderBackButton).not.toBeVisible();

    // Re-expand: skipActiveItemNavigation is now false → navigateToActiveItem runs → active link visible
    await sidenavPO.collapseButton.click();
    await expect(sidenavPO.mobileHeaderBackButton).toBeVisible();
    await expect(sidenavPO.activeLink).toBeVisible();
  });

  test('should collapse when dragging to minimum and show active item when dragging to expand on mobile', async ({
    page,
    SidenavPO
  }) => {
    await page.goto('sidenav/minimize');
    const sidenavPO = SidenavPO.get();

    // Starts expanded: drag the handle to x=0 to collapse
    let bbox = await sidenavPO.resizeButton.boundingBox();
    let handleX = bbox!.x + bbox!.width / 2;
    let handleY = bbox!.y + bbox!.height / 2;

    await page.mouse.move(handleX, handleY);
    await page.mouse.down();
    await page.mouse.move(0, handleY);
    await page.mouse.up();

    // Collapsed: root level icons visible, labels gone, no navigation depth
    await expect(sidenavPO.sidenavButton.first()).toBeVisible();
    await expect(sidenavPO.sidenavLabel.first()).not.toBeVisible();
    await expect(sidenavPO.mobileHeaderBackButton).not.toBeVisible();

    bbox = await sidenavPO.resizeButton.boundingBox();
    handleX = bbox!.x + bbox!.width / 2;
    handleY = bbox!.y + bbox!.height / 2;

    await page.mouse.move(handleX, handleY);
    await page.mouse.down();
    await page.mouse.move(handleX + 200, handleY);

    // Active parent is in the navigation stack: back button and active link visible
    await expect(sidenavPO.mobileHeaderBackButton).toBeVisible();
    await expect(sidenavPO.activeLink).toBeVisible();

    // Drag back to x=0: onMinimizedChange(true) → mobileNavigationStack.set([]) → root icons
    await page.mouse.move(0, handleY);
    await page.mouse.up();

    // Collapsed: root level icons visible, labels gone, no navigation depth
    await expect(sidenavPO.sidenavButton.first()).toBeVisible();
    await expect(sidenavPO.sidenavLabel.first()).not.toBeVisible();
    await expect(sidenavPO.mobileHeaderBackButton).not.toBeVisible();
  });
});
