import { test } from '../../test';

const placements = ['bottom-start', 'bottom-end', 'top-start', 'top-end'] as const;
const rtl = [false, true] as const;

test(`positioning`, async ({ page, snapshot, setView, DropdownPO, legacy }) => {
  const locatorContainer = page.locator('#container');
  const dropdown = DropdownPO.get();
  const queryParam = legacy ? 'position' : 'placement';
  for (const isRtl of rtl) {
    await setView({ rtl: isRtl });
    for (const placement of placements) {
      await page.goto(`/dropdown/basic?${queryParam}=${placement}`);
      await dropdown.open();
      await snapshot.expect({
        target: locatorContainer,
        suffix: placement
      });
      await dropdown.button.click();
    }
  }
});
