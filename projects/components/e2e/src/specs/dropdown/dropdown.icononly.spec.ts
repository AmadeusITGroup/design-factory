import { test } from '../../test';

test(`icon only`, async ({ page, snapshot, DropdownPO }) => {
  const dropdown = DropdownPO.get();
  await page.goto(`/dropdown/icononly`);
  await snapshot.expect({
    target: dropdown.button
  });
});
