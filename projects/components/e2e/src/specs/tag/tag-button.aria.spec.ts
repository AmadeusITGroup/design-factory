import { expect } from '@playwright/test';
import { test } from '../../test';

test('axe and a11y snapshot @non-legacy', async ({ page, axe, snapshot, setView }) => {
  await page.goto('/tag-button/basic?surface=default');

  await snapshot.expectA11y(page.locator('#df-tag-button-soft-success'), { suffix: 'soft' });
  await axe();

  await setView({ theme: 'dark' });
  await axe();
});

test('the focusable container exposes the aria label and hides the inner action spans @non-legacy', async ({
  page,
  TagButtonPO
}) => {
  await page.goto('/tag-button/basic');

  const basic = TagButtonPO(page.locator('#df-tag-button-soft-success'));
  await expect(basic.locatorRoot).toHaveAttribute('tabindex', '0');
  await expect(basic.interactiveContent).not.toHaveAttribute('tabindex');
  await expect(basic.interactiveContent).toHaveAttribute('aria-hidden', 'true');
  await basic.locatorRoot.focus();
  await basic.interactiveContent.evaluate((element: HTMLElement) => element.focus());
  await expect(basic.locatorRoot).toBeFocused();
  await expect(basic.interactiveContent).not.toBeFocused();
  await expect(basic.locatorRoot).toHaveAttribute('role', 'button');
  await expect(basic.locatorRoot).toHaveAttribute('aria-label', /.+/);
  await expect(basic.locatorRoot).not.toHaveAttribute('aria-keyshortcuts');
});
