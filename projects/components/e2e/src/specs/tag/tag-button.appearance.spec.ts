import type { State } from '@design-factory/playwright-testing';
import { test } from '../../test';

const themes = ['light', 'dark'] as const;
const states: State[] = ['hover', 'active', 'focus', 'focus:hover', 'focus:active'];

const appearances = ['soft'];
const types = ['success', 'info', 'warning', 'danger', 'neutral', 'tip', 'chromatic1', 'chromatic2', 'white'];

test.describe('tag button primary states', () => {
  for (const appearance of appearances) {
    for (const type of types) {
      const id = `${appearance}-${type}`;

      test(`${id} @non-legacy`, async ({ page, snapshot, setView, TagButtonPO }) => {
        await page.goto('/tag-button/basic');

        const wrapper = page.locator(`#df-tag-button-${id}`);
        const button = TagButtonPO(wrapper).locatorRoot;

        for (const theme of themes) {
          await setView({ theme });

          await snapshot.expect({ target: wrapper, suffix: id });
          await snapshot.expectForStates(button, states, { target: wrapper, suffix: `${id}-primary` });
        }
      });
    }
  }
});

const groupIds = ['df-tag-button-soft', 'df-tag-button-outline'];

test('tag button groups @non-legacy', async ({ page, snapshot, setView }) => {
  await setView({ theme: 'light' });
  await page.goto('/tag-button/basic');

  for (const id of groupIds) {
    await snapshot.expect({ target: page.locator(`#${id}`), suffix: id });
  }
});

test('tag button icon group @non-legacy', async ({ page, snapshot, setView }) => {
  await setView({ theme: 'light' });
  await page.goto('/tag-button/basic');

  await snapshot.expect({ target: page.locator('#df-tag-button-icon'), suffix: 'df-tag-button-icon' });
});
