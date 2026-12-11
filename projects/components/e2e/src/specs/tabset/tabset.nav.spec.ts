import { expect } from '@playwright/test';
import { test } from '../../test';

test.beforeEach(async ({ setView }) => {
  await setView({ media: 'xs' });
});

test('routed navigation @non-legacy', async ({ page, snapshot, axe, setView }) => {
  await page.goto('/tabset/nav');
  await snapshot.expect();
  await snapshot.expectA11y();
  await axe();

  await setView({ media: 'xs', rtl: true });
  await snapshot.expect();
});

test('links preserve query parameters and fragments @non-legacy', async ({ page, TabSetNavPO }) => {
  await page.goto('/tabset/nav/summary');
  const nav = TabSetNavPO.get();
  await nav.navigate('Details');
  await expect(page).toHaveURL(/\/tabset\/nav\/details\?.*view=full.*#note$/);
  await nav.expectCurrent('Details');
  await expect(page.getByRole('textbox', { name: 'Note' })).toBeVisible();
});

test('nested navigation follows direct entry, reload and browser history @non-legacy', async ({
  page,
  TabSetNavPO,
  snapshot,
  axe
}) => {
  await page.goto('/tabset/nav/details');
  const record = TabSetNavPO.get();
  const details = TabSetNavPO.get(1);
  await record.expectCurrent('Details');
  await details.expectCurrent('Notes');

  await details.navigate('Activity');
  await expect(page).toHaveURL(/\/tabset\/nav\/details\/activity\?/);
  await record.expectCurrent('Details');
  await details.expectCurrent('Activity');
  await expect(page.getByText('Record activity.')).toBeVisible();
  await snapshot.expectA11y(undefined, { suffix: 'nested' });
  await axe();

  await page.reload();
  await record.expectCurrent('Details');
  await details.expectCurrent('Activity');
  await page.goBack();
  await record.expectCurrent('Details');
  await details.expectCurrent('Notes');
  await expect(page.getByRole('textbox', { name: 'Note' })).toBeVisible();
  await page.goForward();
  await record.expectCurrent('Details');
  await details.expectCurrent('Activity');
});

test('async route guard preserves the current link until navigation is accepted @non-legacy', async ({
  page,
  TabSetNavPO
}) => {
  await page.goto('/tabset/nav/details');
  const nav = TabSetNavPO.get();
  await page.getByRole('textbox', { name: 'Note' }).fill('Edited');
  const confirmation = page.getByRole('group', { name: 'Unsaved changes' });

  await TabSetNavPO.get(1).navigate('Activity');
  await expect(confirmation).toBeVisible();
  await nav.expectCurrent('Details');
  await TabSetNavPO.get(1).expectCurrent('Notes');
  await confirmation.getByRole('button', { name: 'Stay' }).click();
  await expect(confirmation).toBeHidden();
  await expect(page.getByRole('textbox', { name: 'Note' })).toHaveValue('Edited');

  await nav.link('Details').focus();
  await page.keyboard.press('Home');
  await page.keyboard.press('Space');
  await expect(confirmation).toBeVisible();
  await nav.expectCurrent('Details');
  await expect(page).toHaveURL(/\/tabset\/nav\/details\?/);
  await confirmation.getByRole('button', { name: 'Leave' }).click();
  await nav.expectCurrent('Summary');
  await expect(page.getByText('Record summary.')).toBeVisible();
});

test('unlisted routes do not select or navigate to the first link @non-legacy', async ({ page, TabSetNavPO, axe }) => {
  await page.goto('/tabset/nav/unlisted');
  await expect(page.getByText('Unlisted record.')).toBeVisible();
  await expect(TabSetNavPO.get().currentLink).toHaveCount(0);
  await expect(page).toHaveURL(/\/tabset\/nav\/unlisted\?/);
  await axe();
});

test('routed tab states @non-legacy', async ({ page, snapshot, TabSetNavPO, uiState, setView }) => {
  for (const theme of ['light', 'dark'] as const) {
    for (const selection of ['selected', 'unselected'] as const) {
      await setView({ media: 'xs', theme });
      await page.goto('/tabset/nav/summary');
      const tabs = TabSetNavPO.get();
      const tab = tabs.link(selection === 'selected' ? 'Summary' : 'Details');
      const focusTarget = async () => {
        await tabs.link('Summary').focus();
        await page.keyboard.press(selection === 'selected' ? 'Home' : 'End');
        await expect(tab).toBeFocused();
      };

      const crop = { target: tab, padding: 8 };

      await snapshot.expect({ crop, suffix: selection });
      await snapshot.expectForStates(tab, ['hover', 'active', 'focus', 'focus:hover'], {
        crop,
        suffix: selection,
        focusTarget
      });

      // Anchors don't enter :active on Space. Press the focused link with the pointer.
      await focusTarget();
      await uiState.enter(tab, 'active');
      await snapshot.expect({ crop, suffix: `${selection}-focus-active` });
      await uiState.exit('active');

      await snapshot.withVisitedState(tab, async () => {
        await snapshot.expect({ crop, suffix: `${selection}-visited` });
      });
    }
  }
});

test('disabled routed tab states @non-legacy', async ({ page, snapshot, TabSetNavPO, setView }) => {
  for (const theme of ['light', 'dark'] as const) {
    await setView({ media: 'xs', theme });
    await page.goto('/tabset/nav/summary');
    const tab = TabSetNavPO.get().link('History');
    const crop = { target: tab, padding: 8 };
    await snapshot.expect({ crop, suffix: 'disabled' });
    await snapshot.expectForStates(tab, ['hover', 'active'], { crop, suffix: 'disabled' });
    await snapshot.withVisitedState(tab, async () => {
      await snapshot.expect({ crop, suffix: 'disabled-visited' });
    });
  }
});
