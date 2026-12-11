import { expect } from '@playwright/test';
import { test } from '../../test';

test('examples', async ({ legacy, page, snapshot, setView }) => {
  for (const rtl of [false, true]) {
    await setView({ media: 'sm', rtl });
    await page.goto('/tabset/basic');
    const examples = legacy ? ['start', 'justified'] : ['start', 'justified', 'closable'];
    for (const example of examples) {
      await snapshot.expect({ target: page.locator(`#${example}`), suffix: example });
    }
  }

  await setView({ media: 'sm', theme: 'dark', rtl: false });
  await page.goto('/tabset/basic');
  await snapshot.expect({ target: page.locator('#start'), suffix: 'start' });
});

test('wrapped rows @non-legacy', async ({ page, snapshot, TabSetPO, setView }) => {
  await setView({ media: 'xs' });
  await page.goto('/tabset/wrapping');
  const tabs = TabSetPO.get();
  const crop = { target: tabs.locatorRoot, padding: 8 };
  await snapshot.expect({ crop, suffix: 'wrapping' });
  await snapshot.expectForStates(tabs.tab('Settings'), ['hover'], { crop, suffix: 'wrapping' });
});

test('multiple tabsets are accessible after selection', async ({ page, snapshot, TabSetPO, setView, axe }) => {
  await setView({ media: 'sm' });
  await page.goto('/tabset/basic');
  await TabSetPO.get(0).select('Details');
  await TabSetPO.get(0).expectSelected('Details');
  await TabSetPO.get(1).expectSelected('Summary');
  await snapshot.expectA11y();
  await axe();
});

test('tab states', async ({ page, resetPage, snapshot, TabSetPO, setView }) => {
  for (const theme of ['light', 'dark'] as const) {
    if (theme === 'dark') {
      // Space release in the unselected focus state changes selection; start the next theme fresh.
      await resetPage();
    }
    for (const selection of ['selected', 'unselected'] as const) {
      await setView({ media: 'sm', theme });
      await page.goto('/tabset/basic');
      const tabs = TabSetPO.get();
      const tab = tabs.tab(selection === 'selected' ? 'Summary' : 'Details');
      const crop = { target: tab, padding: 8 };
      await snapshot.expect({ crop, suffix: selection });
      await snapshot.expectForStates(tab, ['hover', 'active', 'focus', 'focus:hover', 'focus:active'], {
        crop,
        suffix: selection,
        focusTarget: async (target) => {
          await tabs.tab('Summary').focus();
          await page.keyboard.press(selection === 'selected' ? 'Home' : 'End');
          await expect(target).toBeFocused();
        }
      });
    }
  }
});

test('closable tab states @non-legacy', async ({ page, snapshot, TabSetPO, setView }) => {
  for (const theme of ['light', 'dark'] as const) {
    for (const selection of ['selected', 'unselected'] as const) {
      await setView({ media: 'sm', theme });
      await page.goto('/tabset/basic');
      const tabs = TabSetPO.get(2);
      const tab = tabs.tab(selection === 'selected' ? 'Summary' : 'Details');
      const focusTarget = async () => {
        await tabs.tab('Summary').focus();
        await page.keyboard.press(selection === 'selected' ? 'Home' : 'End');
        await expect(tab).toBeFocused();
      };

      const suffix = `closable-${selection}`;
      const crop = { target: tab, padding: 8 };
      await snapshot.expect({ crop, suffix });
      await snapshot.expectForStates(tab.locator('.df-tabset-label'), ['focus'], { crop, suffix, focusTarget });
      await snapshot.expectForStates(tab.locator('.df-tabset-close'), ['hover', 'active', 'focus:hover'], {
        crop,
        suffix: `${suffix}-close`,
        focusTarget
      });
    }
  }
});

test('disabled tab states', async ({ page, snapshot, TabSetPO, setView }) => {
  for (const theme of ['light', 'dark'] as const) {
    await setView({ media: 'sm', theme });
    await page.goto('/tabset/basic');
    const tab = TabSetPO.get().tab('History');
    const crop = { target: tab, padding: 8 };
    await snapshot.expect({ crop, suffix: 'disabled' });
    await snapshot.expectForStates(tab, ['hover', 'active'], { crop, suffix: 'disabled' });
  }
});

test('disabled closable tab states @non-legacy', async ({ page, snapshot, TabSetPO, setView }) => {
  for (const theme of ['light', 'dark'] as const) {
    await setView({ media: 'sm', theme });
    await page.goto('/tabset/basic');
    const tab = TabSetPO.get(2).tab('History');
    const crop = { target: tab, padding: 8 };
    await snapshot.expect({ crop, suffix: 'closable-disabled' });
    await snapshot.expectForStates(tab.locator('.df-tabset-close'), ['hover', 'active'], {
      crop,
      suffix: 'closable-disabled-close'
    });
  }
});
