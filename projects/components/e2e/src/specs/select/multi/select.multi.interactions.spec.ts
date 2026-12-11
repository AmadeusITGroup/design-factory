import type { DfMultiSelectPO } from '@design-factory/page-objects';
import { expect } from '@playwright/test';
import { test } from '../../../test';

async function selectCities(select: DfMultiSelectPO) {
  await select.open();
  for (const name of [/^Biot/, /^Nice$/, /^Vallauris$/, /^Grasse$/]) {
    await (await select.getOption(name)).click();
  }
  await select.close();
}

test.beforeEach(async ({ page, setView }) => {
  await setView({ media: 'sm' });
  await page.goto('/select/multi/basic');
});

test('choices toggle with pointer and keyboard without closing or selecting on Tab @non-legacy', async ({
  page,
  MultiSelectPO
}) => {
  const po = MultiSelectPO.get();
  const select = po.trigger;
  const model = page.getByRole('status', { name: 'Model' });
  await po.open();
  await (await po.getOption(/^Biot/)).click();
  await expect(select).toHaveAttribute('aria-expanded', 'true');
  await expect(select).toBeFocused();
  await expect(model).toHaveText('biot');
  await select.press('ArrowDown');
  await expect(model).toHaveText('biot');
  await select.press('Space');
  await expect(model).toHaveText('biot,nice');
  await select.press('Enter');
  await expect(model).toHaveText('biot');
  await (await po.getOption('Antibes')).click({ force: true });
  await expect(model).toHaveText('biot');
  await select.press('Tab');
  await expect(select).toHaveAttribute('aria-expanded', 'false');
  await expect(po.clearButton).toBeFocused();
  await expect(model).toHaveText('biot');
  const tag = po.tag();
  await select.focus();
  await select.press('ArrowLeft');
  await expect(tag).toBeFocused();
  await tag.press('Backspace');
  await expect(model).toBeEmpty();
  await expect(select).toBeFocused();
  await expect(select).toHaveText('Select one or more value');
  await select.press('n');
  await expect(select).toHaveAttribute('aria-expanded', 'true');
  await expect(model).toBeEmpty();
  await select.press('Space');
  await select.press('Escape');
  await expect(model).toHaveText('nice');
  await po.clearButton.click();
  await expect(model).toBeEmpty();
  await expect(select).toBeFocused();
});

for (const rtl of [false, true]) {
  test(`tags use arrows instead of Tab and retain adjacent focus after removal, rtl=${rtl} @non-legacy`, async ({
    page,
    setView,
    MultiSelectPO
  }) => {
    await setView({ rtl });
    const po = MultiSelectPO.get();
    await selectCities(po);
    await page.locator('df-form-field').evaluate((field) => {
      const before = document.createElement('button');
      before.textContent = 'Before select';
      field.before(before);
    });
    const select = po.trigger;
    const tags = po.tags;
    const disclosure = po.disclosure;
    const clear = po.clearButton;
    const model = page.getByRole('status', { name: 'Model' });
    const previous = rtl ? 'ArrowRight' : 'ArrowLeft';
    const next = rtl ? 'ArrowLeft' : 'ArrowRight';

    await select.focus();
    await select.press('Tab');
    await expect(disclosure).toBeFocused();
    await disclosure.press('Shift+Tab');
    await expect(select).toBeFocused();
    await select.press(next);
    await expect(tags.first()).toBeFocused();
    await tags.first().press(previous);
    await expect(select).toBeFocused();
    await select.press(previous);
    await expect(tags).toHaveCount(4);
    await expect(tags.nth(3)).toBeFocused();
    await expect(disclosure).toHaveText('See less');
    await expect(select).toHaveAttribute('aria-expanded', 'false');
    await expect(model).toHaveText('biot,nice,vallauris,grasse');
    await tags.nth(3).press(next);
    await expect(select).toBeFocused();
    await select.press(previous);
    await tags.nth(3).press('Tab');
    await expect(disclosure).toBeFocused();
    await disclosure.press('Tab');
    await expect(clear).toBeFocused();
    await clear.press('Shift+Tab');
    await expect(disclosure).toBeFocused();
    await disclosure.press('Shift+Tab');
    await expect(select).toBeFocused();
    await select.press(previous);
    await tags.nth(3).press('Shift+Tab');
    await expect(page.getByRole('button', { name: 'Before select' })).toBeFocused();

    for (const key of ['ArrowUp', 'ArrowDown', 'Space', 'Enter']) {
      await select.focus();
      await select.press(previous);
      await tags.nth(3).press(previous);
      await expect(tags.nth(2)).toBeFocused();
      await tags.nth(2).press(key);
      const option = await po.getOption('Vallauris');
      await expect(select).toHaveAttribute('aria-expanded', 'true');
      await expect(select).toHaveAttribute('aria-activedescendant', (await option.getAttribute('id'))!);
      await expect(select).toBeFocused();
      await expect(model).toHaveText('biot,nice,vallauris,grasse');
      await select.press('Escape');
    }

    await select.focus();
    await select.press(previous);
    await tags.nth(3).press(previous);
    await tags.nth(2).press('Delete');
    await expect(model).toHaveText('biot,nice,grasse');
    await expect(tags.nth(2)).toBeFocused();
    await expect(tags.nth(2)).toHaveText('Grasse');
    await tags.nth(2).press('Backspace');
    await expect(model).toHaveText('biot,nice');
    await expect(tags.nth(1)).toBeFocused();
    await tags.nth(1).press('Delete');
    await expect(model).toHaveText('biot');
    await expect(tags.first()).toBeFocused();
    await tags.first().press('Enter');
    await expect(select).toHaveAttribute('aria-expanded', 'true');
    await expect(select).toBeFocused();
    await select.press('Escape');
    await select.press(previous);
    await tags.first().press('Delete');
    await expect(model).toBeEmpty();
    await expect(select).toBeFocused();
    await select.press('Tab');
    await expect(page.getByRole('button', { name: 'After select' })).toBeFocused();
  });
}

test('selection disclosure supports keyboard, resizing, removal and clearing @non-legacy', async ({
  page,
  setView,
  MultiSelectPO
}) => {
  await setView({ media: 'md' });
  const po = MultiSelectPO.get();
  await selectCities(po);
  const select = po.trigger;
  const model = page.getByRole('status', { name: 'Model' });
  const disclosure = po.disclosure;
  await disclosure.focus();
  await disclosure.press('Enter');
  await expect(disclosure).toHaveText('See less');
  await expect(disclosure).toBeFocused();
  await expect(select).toHaveAttribute('aria-expanded', 'false');
  await expect(model).toHaveText('biot,nice,vallauris,grasse');
  await disclosure.press('Space');
  await expect(disclosure).toHaveText('+3');
  await disclosure.press('Enter');
  await po.tagCloseButton().click();
  await expect(model).toHaveText('nice,vallauris,grasse');
  await expect(disclosure).toHaveCount(0);
  await expect(po.tags).toHaveCount(3);
  await expect(po.tag()).toBeFocused();
  const field = page.locator('df-form-field');
  await field.evaluate((element: HTMLElement) => (element.style.width = '200px'));
  await disclosure.click();
  await expect(disclosure).toHaveText('See less');
  await disclosure.focus();
  await field.evaluate((element: HTMLElement) => (element.style.width = '600px'));
  await expect(disclosure).toHaveCount(0);
  await expect(select).toBeFocused();
  await field.evaluate((element: HTMLElement) => (element.style.width = '200px'));
  await disclosure.click();
  await po.clearButton.click();
  await expect(model).toBeEmpty();
  await expect(disclosure).toHaveCount(0);
  await expect(select).toBeFocused();
  await select.press('Enter');
  await select.press('ControlOrMeta+a');
  await select.press('Escape');
  await expect(disclosure).toHaveAttribute('aria-expanded', 'false');
  await expect(disclosure).toContainText('+');
});

test('long tags show overflow tooltips and pointer removal focuses the adjacent tag @non-legacy', async ({
  page,
  MultiSelectPO
}) => {
  const po = MultiSelectPO.get();
  await selectCities(po);
  const select = po.trigger;
  const tags = po.tags;
  await expect(tags).toHaveCount(1);
  const label = po.tagLabel();
  const fullLabel = (await label.textContent())!.trim();
  await expect(tags.first()).toHaveAccessibleName(`${fullLabel}. Press Delete to remove`);
  await tags.first().hover();
  await expect(page.getByRole('tooltip')).toHaveText(fullLabel);
  await label.click();
  await expect(select).toHaveAttribute('aria-expanded', 'true');
  await expect(select).toBeFocused();
  await expect(page.getByRole('tooltip')).toBeHidden();
  await expect(page.getByRole('status', { name: 'Model' })).toHaveText('biot,nice,vallauris,grasse');
  await select.press('Escape');
  await page.mouse.move(0, 0);
  await tags.first().focus();
  await expect(page.getByRole('tooltip')).toHaveText(fullLabel);
  await page.keyboard.press('Escape');
  await expect(page.getByRole('tooltip')).toBeHidden();
  await po.tagCloseButton().click();
  await expect(page.getByRole('status', { name: 'Model' })).toHaveText('nice,vallauris,grasse');
  await expect(tags.first()).toBeFocused();
  await tags.first().hover();
  await expect(page.getByRole('tooltip')).toBeHidden();
});

test('popup keyboard navigation loops and scrolls while pointer hover does not scroll @non-legacy', async ({
  page,
  MultiSelectPO
}) => {
  const po = MultiSelectPO.get();
  const select = po.trigger;
  await po.open();
  const listbox = await po.getListbox();
  const option = await po.getOption('City I');
  const pointer = await option.evaluate((element) => {
    const list = element.closest('[role="listbox"]')!;
    const row = element.getBoundingClientRect();
    const bounds = list.getBoundingClientRect();
    list.scrollTop += row.top - bounds.top - list.clientHeight + row.height / 2;
    const visibleRow = element.getBoundingClientRect();
    return { x: visibleRow.left + 20, y: visibleRow.top + row.height / 4 };
  });
  const scrollTop = await listbox.evaluate((element) => element.scrollTop);
  await page.mouse.move(pointer.x, pointer.y);
  await expect(select).toHaveAttribute('aria-activedescendant', (await option.getAttribute('id'))!);
  expect(await listbox.evaluate((element) => element.scrollTop)).toBe(scrollTop);
  await select.press('ArrowDown');
  await expect.poll(() => listbox.evaluate((element) => element.scrollTop)).toBeGreaterThan(scrollTop);
  const last = await po.getOption('City Z');
  await select.press('End');
  await expect(last).toBeInViewport({ ratio: 1 });
  await select.press('ArrowDown');
  await expect(select).toHaveAttribute(
    'aria-activedescendant',
    (await (await po.getOption(/^Biot/)).getAttribute('id'))!
  );
  await select.press('ArrowUp');
  await expect(select).toHaveAttribute('aria-activedescendant', (await last.getAttribute('id'))!);
  await select.press('Alt+ArrowUp');
  await expect(select).toHaveAttribute('aria-expanded', 'false');
  await expect(select).toBeFocused();
});
