import { expect } from '@playwright/test';
import { test } from '../../test';

test('A11y snapshot', async ({ page, snapshot, DropdownPO }) => {
  const dropdown = DropdownPO.get();
  for (const container of [null, 'body'] as const) {
    await page.goto(`/dropdown/basic${container ? `?container=${container}` : ''}`);

    await snapshot.expectA11y(undefined, { suffix: 'close' });

    await dropdown.open();
    await snapshot.expectA11y(undefined, { suffix: 'opened' });

    // Close dropdown for next iteration
    await dropdown.button.click();
  }
});

test('attributes @non-legacy', async ({ page, DropdownPO }) => {
  const dropdown = DropdownPO.get();
  await page.goto('/dropdown/basic');

  // The host retains its live-region semantics; role applies to the rendered popup.
  await expect(dropdown.host).not.toHaveAttribute('role', /.*/);
  await expect(dropdown.host).toHaveAttribute('aria-live', 'polite');
  const hostId = await dropdown.host.getAttribute('id');
  expect(hostId).toBeTruthy();

  await expect(dropdown.button).toHaveAttribute('aria-haspopup', 'listbox');
  await expect(dropdown.button).toHaveAttribute('aria-expanded', 'false');
  await expect(dropdown.button).not.toHaveAttribute('aria-controls');

  await dropdown.open();

  await expect(dropdown.button).toHaveAttribute('aria-expanded', 'true');
  // aria-controls references the declaring host; the popup window's role is asserted below.
  await expect(dropdown.button).toHaveAttribute('aria-controls', hostId!);
  await expect(dropdown.button).not.toHaveAttribute('aria-owns');

  // The rendered window receives the listbox role, while the host retains the id reference.
  const menuId = await dropdown.menu.getAttribute('id');
  expect(menuId).toBeNull();
  await expect(dropdown.menu).not.toHaveAttribute('aria-live', /.*/);
  await expect(dropdown.menu).toHaveAttribute('role', 'listbox');
  await expect(dropdown.menu.getByRole('option')).toHaveCount(4);

  // Inline (container=null): the DOM expresses ownership, so no aria-owns on the host.
  await expect(dropdown.host).not.toHaveAttribute('aria-owns');
});

test('aria-owns when container is body @non-legacy', async ({ page, DropdownPO }) => {
  const dropdown = DropdownPO.get();
  await page.goto('/dropdown/basic?container=body');

  await dropdown.open();

  const menuId = await dropdown.menu.getAttribute('id');
  expect(menuId).toBeTruthy();
  // When the menu is relocated to the body, the host re-establishes ownership via aria-owns.
  await expect(dropdown.host).toHaveAttribute('aria-owns', menuId!);
  await expect(dropdown.menu.getByRole('option')).toHaveCount(4);
});
