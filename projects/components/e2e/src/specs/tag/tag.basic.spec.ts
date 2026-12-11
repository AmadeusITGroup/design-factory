import type { State } from '@design-factory/playwright-testing';
import { test } from '../../test';

const themes = ['light', 'dark'] as const;

const legacyStates: State[] = ['hover', 'focus', 'active', 'focus:hover'];
const legacySolidTagIds = ['success', 'error', 'warning', 'info', 'neutral', 'chromatic1', 'chromatic2', 'tip'];
const legacyTagIds = [...legacySolidTagIds, ...legacySolidTagIds.map((id) => `${id}-soft`)];

test.describe('tag closable-interactive', () => {
  for (const id of legacyTagIds) {
    test(`${id} @legacy`, async ({ page, snapshot, setView, TagPO }) => {
      await page.goto('/tag/basic');

      const wrapper = page.locator(`#tag-closable-interactive-${id}`);
      const tagPO = TagPO(wrapper);
      const mainButton = tagPO.locatorRoot;
      const closeButton = tagPO.closeButton;

      for (const theme of themes) {
        await setView({ theme });

        await snapshot.expect({ target: wrapper, suffix: id });
        await snapshot.expectForStates(mainButton, legacyStates, { target: wrapper, suffix: id });
        await snapshot.expectForStates(closeButton, legacyStates, { target: wrapper, suffix: `${id}-close` });
      }
    });
  }
});

const legacyGroupIds = [
  'tag-closable-basic',
  'tag-closable-soft',
  'tag-closable-interactive',
  'tag-interactive-status',
  'tag-interactive-soft',
  'tag-outline-closable',
  'tag-outline-interactive',
  'tag-outline-interactive-closable',
  'tag-icon-default'
];

test('tag groups @legacy', async ({ page, snapshot, setView }) => {
  await setView({ theme: 'light' });
  await page.goto('/tag/basic');

  for (const id of legacyGroupIds) {
    await snapshot.expect({ target: page.locator(`#${id}`), suffix: id });
  }
});

const nonLegacyStates: State[] = ['hover', 'active'];
const nonLegacyAppearances = ['soft'];
const nonLegacyTypes = ['success', 'info', 'warning', 'danger', 'neutral', 'tip', 'chromatic1', 'chromatic2', 'white'];

test.describe('tag close button states', () => {
  for (const appearance of nonLegacyAppearances) {
    for (const type of nonLegacyTypes) {
      const id = `${appearance}-${type}`;

      test(`${id} @non-legacy`, async ({ page, snapshot, setView, TagPO }) => {
        await page.goto('/tag/basic');

        const wrapper = page.locator(`#df-tag-${id}`);
        const closeButton = TagPO(wrapper).closeButton;
        const host = TagPO(wrapper).locatorRoot;

        for (const theme of themes) {
          await setView({ theme });

          await snapshot.expect({ target: wrapper, suffix: id });
          await snapshot.expectForStates(host, ['focus'], { target: wrapper, suffix: `${id}-focus` });
          await snapshot.expectForStates(closeButton, nonLegacyStates, { target: wrapper, suffix: `${id}-close` });
        }
      });
    }
  }
});

const nonLegacyGroupIds = ['df-tag-soft', 'df-tag-outline'];

test('tag groups @non-legacy', async ({ page, snapshot, setView }) => {
  await setView({ theme: 'light' });
  await page.goto('/tag/basic');

  for (const id of nonLegacyGroupIds) {
    await snapshot.expect({ target: page.locator(`#${id}`), suffix: id });
  }
});
