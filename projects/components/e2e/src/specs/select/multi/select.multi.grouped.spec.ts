import { expect } from '@playwright/test';
import { test } from '../../../test';

for (const view of [{ theme: 'light' }, { theme: 'dark' }, { theme: 'light', rtl: true }] as const) {
  for (const selectableGroups of [false, true]) {
    test(`grouped ${selectableGroups} ${JSON.stringify(view)} @non-legacy`, async ({
      page,
      snapshot,
      setView,
      axe,
      MultiSelectPO
    }) => {
      await setView({ media: 'xs', ...view });
      await page.goto(`/select/multi/grouped?selectableGroups=${selectableGroups}`);
      const po = MultiSelectPO.get();
      const select = po.trigger;
      await po.open();
      const listbox = await po.getListbox();
      await page.mouse.move(0, 0);
      const suffix = selectableGroups ? 'selectable-opened' : 'opened';
      const crop = { target: page.locator('.select-example').or(await po.getPopup()), padding: 8 };
      await snapshot.expect({ suffix, crop });
      await axe();
      const first = await po.getOption(selectableGroups ? 'French Riviera' : 'Biot');
      const last = await po.getOption('Grasse');
      await select.press('End');
      await expect(select).toHaveAttribute('aria-activedescendant', (await last.getAttribute('id'))!);
      await select.press('ArrowDown');
      await expect(select).toHaveAttribute('aria-activedescendant', (await first.getAttribute('id'))!);
      await select.press('ArrowUp');
      await expect(select).toHaveAttribute('aria-activedescendant', (await last.getAttribute('id'))!);
      if (selectableGroups) {
        await first.click();
        await expect(first).toHaveAttribute('aria-checked', 'true');
        await expect(await po.getOption('Antibes')).toHaveAttribute('aria-selected', 'false');
        await (await po.getOption('Biot')).click();
        await expect(first).toHaveAttribute('aria-checked', 'mixed');
        await page.mouse.move(0, 0);
        await snapshot.expect({ suffix: 'mixed', crop });
        await select.press('Home');
        await select.press('Space');
        await expect(first).toHaveAttribute('aria-checked', 'true');
        await select.press('Space');
        await expect(listbox.getByRole('option', { selected: true })).toHaveCount(0);
      } else {
        await expect(await po.getOption('French Riviera')).toHaveCount(0);
        await listbox.getByText('French Riviera', { exact: true }).click();
        await expect(listbox.getByRole('option', { selected: true })).toHaveCount(0);
        await select.press('Home');
        await select.press('Space');
        await expect(first).toHaveAttribute('aria-selected', 'true');
      }
    });
  }
}
