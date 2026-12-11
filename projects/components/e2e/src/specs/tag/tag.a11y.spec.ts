import { expect } from '@playwright/test';
import { test } from '../../test';

const legacyFirstTagByGroup = [
  { id: 'tag-closable-success', suffix: 'closable' },
  { id: 'tag-closable-interactive-success', suffix: 'closable-interactive' },
  { id: 'tag-interactive-success', suffix: 'interactive' },
  { id: 'tag-outline-closable-success', suffix: 'outline-closable' },
  { id: 'tag-outline-interactive-success', suffix: 'outline-interactive' },
  { id: 'tag-outline-interactive-closable-success', suffix: 'outline-interactive-closable' },
  { id: 'tag-icon-success-interactive-closable', suffix: 'icon-interactive-closable' }
] as const;

test('axe and a11y snapshot @legacy', async ({ page, axe, snapshot, setView, TagPO }) => {
  await page.goto('/tag/basic?surface=default');

  for (const { id, suffix } of legacyFirstTagByGroup) {
    const tagPO = TagPO(page.locator(`#${id}`));
    await snapshot.expectA11y(tagPO.locatorRoot, { suffix });
  }
  await axe();

  await setView({ theme: 'dark' });
  await axe();
});

test('axe and a11y snapshot @non-legacy', async ({ page, axe, snapshot, setView }) => {
  await page.goto('/tag/basic?surface=default');

  await snapshot.expectA11y(page.locator('#df-tag-soft-success'), { suffix: 'soft' });
  await snapshot.expectA11y(page.locator('#df-tag-outline-success'), { suffix: 'outline' });
  await axe();

  await setView({ theme: 'dark' });
  await axe();
});

test('the focusable container exposes the aria label and hides the close button @non-legacy', async ({
  page,
  TagPO
}) => {
  await page.goto('/tag/basic');

  const tag = TagPO(page.locator('#df-tag-soft-success'));
  await expect(tag.content).toHaveText('success');
  await expect(tag.locatorRoot).toHaveAttribute('tabindex', '0');
  await expect(tag.locatorRoot).toHaveAccessibleName('Close success');
  await expect(tag.closeButton).not.toHaveAttribute('tabindex');
  await expect(tag.closeButton).toHaveAttribute('aria-hidden', 'true');

  await tag.locatorRoot.focus();
  await tag.closeButton.evaluate((element: HTMLElement) => element.focus());
  await expect(tag.locatorRoot).toBeFocused();
  await expect(tag.closeButton).not.toBeFocused();
});
