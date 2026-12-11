import { test } from '../../test';

test('dark theme', async ({ snapshot, page, setView, DropdownPO }) => {
  const dropdown = DropdownPO.get();
  const locatorContainer = page.locator('#container');
  await page.goto('/dropdown/basic');
  await setView({ theme: 'dark' });
  await dropdown.open();
  await snapshot.expect({
    target: locatorContainer
  });
});
