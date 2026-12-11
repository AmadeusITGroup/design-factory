import { expect } from '@playwright/test';
import { test } from '../../test';

const additionalSizes = ['sm', 'lg'] as const;

test(`light`, async ({ page, setView, snapshot, AlertPO, viewport }) => {
  for (const rtl of [false, true] as const) {
    await setView({ rtl, theme: 'light', media: 'md' });
    await page.goto('/alert/collapsible');

    const alert = AlertPO.get();
    // bottom right corner
    const { width, height } = viewport ?? { width: 2000, height: 2000 };

    await expect(alert.collapsedContent).toBeHidden();
    await page.mouse.move(width - 1, height - 1);
    await snapshot.expect({ suffix: 'collapsed' });
    await snapshot.expectA11y(alert, { suffix: 'collapsed' });

    await alert.toggleCollapse();
    await expect(alert.collapsedContent).toBeVisible();
    await expect(alert.collapseButton).toContainText('See less');
    await page.mouse.move(width - 1, height - 1);
    await snapshot.expect({ suffix: 'expanded' });
    await snapshot.expectA11y(alert, { suffix: 'expanded' });

    await alert.toggleCollapse();
    await expect(alert.collapsedContent).toBeHidden();
  }
});

test(`expanded sizes`, async ({ page, setView, snapshot, AlertPO, viewport }) => {
  await setView({ theme: 'light', media: 'md' });

  for (const size of additionalSizes) {
    await page.goto(`/alert/collapsible?size=${size}`);

    const alert = AlertPO.get();
    const { width, height } = viewport ?? { width: 2000, height: 2000 };

    await expect(alert.collapsedContent).toBeHidden();
    await alert.toggleCollapse();
    await expect(alert.collapsedContent).toBeVisible();
    await page.mouse.move(width - 1, height - 1);
    await snapshot.expect({ suffix: `${size}-expanded` });

    await alert.toggleCollapse();
    await expect(alert.collapsedContent).toBeHidden();
  }
});
