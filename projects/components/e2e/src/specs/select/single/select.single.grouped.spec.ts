import { expect } from '@playwright/test';
import { test } from '../../../test';

for (const view of [{ theme: 'light' }, { theme: 'dark' }, { theme: 'light', rtl: true }] as const) {
  test(`grouped ${JSON.stringify(view)} @non-legacy`, async ({ page, snapshot, setView, axe, SelectPO }) => {
    await setView({ media: 'xs', ...view });
    await page.goto('/select/single/grouped');
    const po = SelectPO.get();
    const select = po.trigger;
    await po.open();
    await page.mouse.move(0, 0);
    await snapshot.expect({
      suffix: 'opened',
      crop: { target: page.locator('.select-example').or(await po.getPopup()), padding: 8 }
    });
    await axe();
    const popup = await po.getPopup();
    await expect(popup.getByRole('group', { name: 'Cards' })).toBeVisible();
    await expect(popup.getByText('Available payment methods', { exact: true })).toBeVisible();
    await expect(popup.getByText('Choose a payment method from the list above.', { exact: true })).toBeVisible();
    await select.press('End');
    await expect(select).toHaveAttribute(
      'aria-activedescendant',
      (await (await po.getOption('Visa Credit card')).getAttribute('id'))!
    );
    await select.press('Home');
    await select.press('Enter');
    await expect(select).toHaveText('Cash');
    await expect(popup).toHaveCount(0);
  });
}
