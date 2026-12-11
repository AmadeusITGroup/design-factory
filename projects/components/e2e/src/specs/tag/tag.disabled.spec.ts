import { expect } from '@playwright/test';
import { test } from '../../test';

const themes = ['light', 'dark'] as const;

test('tag disabled @legacy', async ({ page, snapshot, setView }) => {
  await page.goto('/tag/disabled');

  const disabledTags = page.locator('#tag-disabled');
  for (const theme of themes) {
    await setView({ theme });
    await snapshot.expect({ target: disabledTags, suffix: 'disabled' });
  }
});

test('disabled tags cannot be focused or activated @legacy', async ({ page, TagPO }) => {
  await page.goto('/tag/disabled');

  const basicTag = TagPO(page.locator('#tag-disabled-basic')).locatorRoot;
  const outlineTag = TagPO(page.locator('#tag-disabled-outline')).locatorRoot;
  const closableBasicPO = TagPO(page.locator('#tag-disabled-interactive-closable-basic'));
  const closableOutlinePO = TagPO(page.locator('#tag-disabled-interactive-closable-outline'));
  const closableBasicTag = closableBasicPO.locatorRoot;
  const closableOutlineTag = closableOutlinePO.locatorRoot;
  const actionOutput = page.locator('#tag-action-output');

  for (const tag of [basicTag, outlineTag, closableBasicTag, closableOutlineTag]) {
    await expect(tag).toHaveAttribute('aria-disabled', 'true');
    await expect(tag).toHaveAttribute('tabindex', '-1');
  }

  await page.locator('#before').focus();
  await page.keyboard.press('Tab');
  await expect(page.locator('#after')).toBeFocused();

  await basicTag.dispatchEvent('click');
  await basicTag.dispatchEvent('keyup', { code: 'Enter' });
  await outlineTag.dispatchEvent('click');
  await outlineTag.dispatchEvent('keyup', { code: 'Enter' });

  await closableBasicPO.content.dispatchEvent('click');
  await closableBasicPO.closeButton.dispatchEvent('click');
  await closableBasicTag.dispatchEvent('keyup', { code: 'Enter' });
  await closableBasicTag.dispatchEvent('keyup', { code: 'Delete' });
  await closableOutlinePO.content.dispatchEvent('click');
  await closableOutlinePO.closeButton.dispatchEvent('click');
  await closableOutlineTag.dispatchEvent('keyup', { code: 'Enter' });
  await closableOutlineTag.dispatchEvent('keyup', { code: 'Delete' });

  await expect(actionOutput).toBeEmpty();
});

test('tag disabled visuals @non-legacy', async ({ page, snapshot, setView }) => {
  await page.goto('/tag/disabled');

  const disabledTags = page.locator('#df-tag-disabled');
  for (const theme of themes) {
    await setView({ theme });
    await snapshot.expect({ target: disabledTags, suffix: 'disabled' });
  }
});

test('disabled tag is skipped in tab order and its close button cannot be clicked @non-legacy', async ({
  page,
  TagPO
}) => {
  await page.goto('/tag/disabled');

  const softTag = TagPO(page.locator('#df-tag-disabled-soft'));
  const outlineTag = TagPO(page.locator('#df-tag-disabled-outline'));

  await expect(softTag.locatorRoot).toHaveAttribute('aria-disabled', 'true');
  await expect(outlineTag.locatorRoot).toHaveAttribute('aria-disabled', 'true');

  await page.locator('#before').focus();
  await page.keyboard.press('Tab');
  await expect(page.locator('#after')).toBeFocused();

  await softTag.closeButton.click({ force: true });
  await outlineTag.closeButton.click({ force: true });
  await expect(page.locator('#tag-action-output')).toBeEmpty();
  await expect(softTag.locatorRoot).not.toBeFocused();
  await expect(outlineTag.locatorRoot).not.toBeFocused();
});

test('focus() is a no-op while disabled and focuses the tag once enabled @non-legacy', async ({ page, TagPO }) => {
  await page.goto('/tag/disabled');

  const softTag = TagPO(page.locator('#df-tag-disabled-soft'));
  const focusButton = page.locator('#focus-tag');
  await focusButton.click();
  await expect(focusButton).toBeFocused();

  await page.locator('#toggle-disabled').click();
  await focusButton.click();
  await expect(softTag.locatorRoot).toBeFocused();
});

test('enabled tags are reachable by keyboard and close with Delete/Backspace @non-legacy', async ({ page, TagPO }) => {
  await page.goto('/tag/disabled');

  await page.locator('#toggle-disabled').click();
  const softTag = TagPO(page.locator('#df-tag-disabled-soft'));
  const outlineTag = TagPO(page.locator('#df-tag-disabled-outline'));
  const actionOutput = page.locator('#tag-action-output');
  await expect(softTag.locatorRoot).toHaveAttribute('tabindex', '0');

  await page.locator('#before').focus();
  await page.keyboard.press('Tab');
  await expect(softTag.locatorRoot).toBeFocused();

  await page.keyboard.press('Tab');
  await expect(outlineTag.locatorRoot).toBeFocused();

  await page.keyboard.press('Tab');
  await expect(page.locator('#after')).toBeFocused();

  await page.keyboard.press('Shift+Tab');
  await expect(outlineTag.locatorRoot).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(softTag.locatorRoot).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(page.locator('#before')).toBeFocused();

  await softTag.locatorRoot.focus();
  await page.keyboard.press('Enter');
  await expect(actionOutput).toBeEmpty();
  await page.keyboard.press('Delete');
  await expect(actionOutput).toHaveText('The close action of the soft tag has been triggered (1)');

  await outlineTag.locatorRoot.focus();
  await page.keyboard.press('Backspace');
  await expect(actionOutput).toHaveText('The close action of the outline tag has been triggered (2)');

  await page.locator('#before').focus();
  await softTag.closeButton.locator('.df-tag-close-icon').click();
  await expect(actionOutput).toHaveText('The close action of the soft tag has been triggered (3)');
  await expect(softTag.locatorRoot).toBeFocused();
});
