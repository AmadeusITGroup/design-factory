import { test } from '../../test';
import { devices } from '@playwright/test';

test.describe('sidenav basic mobile device @non-legacy', () => {
  test.use({
    userAgent: devices['Pixel 7'].userAgent,
    isMobile: true,
    hasTouch: true
  });

  test('sidenav basic mobile screenshot sequence', async ({ page, snapshot, setView, SidenavPO }) => {
    await setView({ media: 'xs', height: 600 });
    await page.goto(`sidenav/basic?searchable=true`);

    await snapshot.expect({ suffix: 'mobile-child' });

    const sidenavPO = SidenavPO.get();

    await sidenavPO.mobileHeaderBackButton.click();
    await snapshot.expect({ suffix: 'mobile-parent' });

    await sidenavPO.search.fill('link');
    await snapshot.expect({ suffix: 'search' });
  });
});
