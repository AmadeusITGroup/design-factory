import { expect } from '@playwright/test';
import { test } from '../../test';

test('a primary button click bubbles up to an ancestor click handler @non-legacy', async ({ page, TagButtonPO }) => {
  await page.goto('/tag-button/basic');

  const target = TagButtonPO(page.locator('#df-tag-button-propagation-ancestor'));
  await target.interactiveContent.click();
  await expect(target.locatorRoot).toBeFocused();

  await expect(page.locator('#tag-action-output')).toHaveText(
    'The primary action of the propagation tag button has been triggered (1)'
  );
  await expect(page.locator('#tag-ancestor-output')).toHaveText('Ancestor clicks: 1');
});
