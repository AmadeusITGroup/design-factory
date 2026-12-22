import { expect } from '@playwright/test';
import type { State } from '@design-factory/playwright-testing';
import { test } from '../../test';

const themes = ['light', 'dark'] as const;
const states: State[] = ['hover', 'active', 'focus', 'focus:hover'];
const appearances = ['soft', 'outline'];
const types = ['success', 'info', 'warning', 'danger', 'neutral', 'tip', 'chromatic1', 'chromatic2', 'white'];

test.describe('axe states', () => {
  for (const type of types) {
    test(`${type} @non-legacy`, async ({ page, setView, axeForStates, TagButtonPO }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto('/tag-button/basic?surface=default');

      for (const theme of themes) {
        await setView({ theme });

        for (const appearance of appearances) {
          const id = `df-tag-button-${appearance}-${type}`;
          const host = TagButtonPO(page.locator(`#${id}`)).locatorRoot;
          await test.step(`${theme} ${appearance}`, () => axeForStates(host, states, { selector: `#${id}` }));
        }
      }
    });
  }
});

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
