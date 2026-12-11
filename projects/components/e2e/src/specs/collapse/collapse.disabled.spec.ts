import { expect } from '@playwright/test';
import { test } from '../../test';

const themes = ['light', 'dark'] as const;

test('disabled screenshots @legacy', async ({ page, snapshot, setView, CollapsePO }) => {
  const collapse = CollapsePO.get();
  const target = page.locator('#collapse-example');

  // the disabled color token differs per theme, so capture the default state in both themes
  for (const theme of themes) {
    await setView({ theme });
    await page.goto('/collapse/disabled');
    await snapshot.expect({ target });
  }

  // hover/active only verify the `:not(:disabled)` guards, which are theme-independent
  await setView({ theme: 'light' });
  await snapshot.expectForStates(collapse.toggle, ['hover', 'active'], { target });
});

test('disabled toggle is skipped in tab order and does not expand @legacy', async ({ page, CollapsePO }) => {
  await page.goto('/collapse/disabled');
  const collapse = CollapsePO.get();
  const beforeButton = page.getByRole('button', { name: 'Before' });
  const afterButton = page.getByRole('button', { name: 'After' });

  await expect(collapse.toggle).toBeDisabled();

  await beforeButton.click();
  await page.keyboard.press('Tab');
  await expect(afterButton).toBeFocused();

  await collapse.toggle.click({ force: true });
  await expect(collapse.toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(await collapse.panel()).toBeHidden();
});

test('disabled axe and a11y snapshot @legacy', async ({ page, axe, snapshot, setView }) => {
  for (const theme of themes) {
    await setView({ theme });
    await page.goto('/collapse/disabled');
    await axe();
  }
  await snapshot.expectA11y(page.locator('#collapse-example'));
});
