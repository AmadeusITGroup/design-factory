import { expect } from '@playwright/test';
import { test } from '../../test';

test('within a card', async ({ legacy, page, snapshot, setView }) => {
  for (const rtl of [false, true]) {
    await setView({ media: 'sm', rtl });
    await page.goto('/tabset/card');
    const cards = legacy ? ['start', 'justified'] : ['start', 'justified', 'closable'];
    for (const card of cards) {
      await snapshot.expect({ crop: { target: page.locator(`#${card}`), padding: 8 }, suffix: card });
    }
  }
});

const corners = [
  { alignment: 'start', index: 0, tab: 'Summary', other: 'Details', key: 'Home' },
  { alignment: 'justified', index: 1, tab: 'Details', other: 'Summary', key: 'End' }
] as const;

test('corner tab states', async ({ page, snapshot, TabSetPO, setView }) => {
  for (const { alignment, index, tab: name, other, key } of corners) {
    for (const selection of ['selected', 'unselected'] as const) {
      await setView({ media: 'sm' });
      await page.goto('/tabset/card');
      const tabs = TabSetPO.get(index);
      const tab = tabs.tab(name);
      await tabs.select(selection === 'selected' ? name : other);
      await page.mouse.move(0, 0);

      const suffix = `${alignment}-${selection}`;
      const crop = { target: tab, padding: 8 };
      await snapshot.expect({ crop, suffix });
      await snapshot.expectForStates(tab, ['hover', 'active', 'focus', 'focus:hover', 'focus:active'], {
        crop,
        suffix,
        focusTarget: async (target) => {
          await tabs.selectedTab.focus();
          await page.keyboard.press(key);
          await expect(target).toBeFocused();
        }
      });
    }
  }
});

test('closable corner tab states in a justified card @non-legacy', async ({ page, snapshot, TabSetPO, setView }) => {
  for (const selection of ['selected', 'unselected'] as const) {
    await setView({ media: 'sm' });
    await page.goto('/tabset/card');
    const tabs = TabSetPO.get(2);
    const tab = tabs.tab('Details');
    await tabs.select(selection === 'selected' ? 'Details' : 'Summary');
    await page.mouse.move(0, 0);

    const suffix = `justified-closable-${selection}`;
    const crop = { target: tab, padding: 8 };
    await snapshot.expect({ crop, suffix });
    await snapshot.expectForStates(tab.locator('.df-tabset-close'), ['hover', 'focus:hover'], {
      crop,
      suffix,
      focusTarget: async () => {
        await tabs.selectedTab.focus();
        await page.keyboard.press('End');
        await expect(tab).toBeFocused();
      }
    });
  }
});
