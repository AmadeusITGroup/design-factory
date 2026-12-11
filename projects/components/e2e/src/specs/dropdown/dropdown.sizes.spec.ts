import { test } from '../../test';

const sizes = ['sm', 'md', 'lg'] as const;

test(`sizes`, async ({ page, snapshot, DropdownPO }) => {
  const dropdown = DropdownPO.get();
  for (const size of sizes) {
    await page.goto(`/dropdown/sizes?size=${size}`);
    await page.mouse.move(300, 200);
    await dropdown.button.evaluate((button) => button.blur());
    await snapshot.expect({
      target: dropdown.button,
      suffix: `${size}-closed`
    });

    await dropdown.open();
    await snapshot.expect({
      target: page.locator('#container'),
      suffix: `${size}-open`
    });
    await dropdown.button.click();
  }
});
