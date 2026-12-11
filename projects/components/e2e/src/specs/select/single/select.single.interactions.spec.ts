import { expect } from '@playwright/test';
import { test } from '../../../test';

test.beforeEach(async ({ page, setView }) => {
  await setView({ media: 'xs' });
  await page.goto('/select/single/basic');
});

test('candidate navigation, commit, cancellation and natural tab order @non-legacy', async ({ page, SelectPO }) => {
  const po = SelectPO.get();
  const select = po.trigger;
  await select.focus();
  await select.press('ArrowUp');
  await expect(select).toBeFocused();
  await expect(select).toHaveAttribute(
    'aria-activedescendant',
    (await (await po.getOption('Rome')).getAttribute('id'))!
  );
  await select.press('ArrowDown');
  await expect(select).toHaveAttribute(
    'aria-activedescendant',
    (await (await po.getOption('Paris')).getAttribute('id'))!
  );
  await select.press('ArrowUp');
  await expect(select).toHaveAttribute(
    'aria-activedescendant',
    (await (await po.getOption('Rome')).getAttribute('id'))!
  );
  await expect((await po.getListbox()).getByRole('option', { selected: true })).toHaveCount(0);
  await select.press('Escape');
  await expect(select).toHaveText('Select cities');
  await select.press('ArrowDown');
  await select.press('ArrowDown');
  await select.press('Enter');
  await expect(select).toHaveText('London');
  await select.press('Space');
  await select.press('End');
  await select.press('Alt+ArrowUp');
  await expect(select).toHaveText('London');
  await expect(select).toHaveAttribute('aria-expanded', 'false');
  await expect(select).toBeFocused();
  await select.press('ArrowDown');
  await select.press('ArrowDown');
  await select.press('Tab');
  await expect(select).toHaveText('London');
  await expect(po.clearButton).toBeFocused();
  await select.focus();
  await select.press('ArrowDown');
  await select.press('Home');
  await select.press('Shift+Tab');
  await expect(select).toHaveText('London');
  await expect(select).toHaveAttribute('aria-expanded', 'false');
  await expect(select).not.toBeFocused();
  await expect(page.getByRole('status', { name: 'Model' })).toHaveText('london');
});

test('type-to-select commits closed, navigates open and cycles repeated characters @non-legacy', async ({
  SelectPO
}) => {
  const po = SelectPO.get();
  const select = po.trigger;
  await select.focus();
  await select.press('l');
  await expect(select).toHaveText('London');
  await expect(select).toHaveAttribute('aria-expanded', 'false');
  await select.press('l');
  await expect(select).toHaveText('Lyon');
  await select.press('ArrowDown');
  await select.press('p');
  await expect(select).toHaveText('Lyon');
  await expect(select).toHaveAttribute(
    'aria-activedescendant',
    (await (await po.getOption('Paris')).getAttribute('id'))!
  );
  await select.press('Space');
  await expect(select).toHaveText('Paris');
  await select.press('ArrowDown');
  await select.press('l');
  await select.press('y');
  await expect(select).toHaveAttribute(
    'aria-activedescendant',
    (await (await po.getOption('Lyon')).getAttribute('id'))!
  );
  await select.press('Enter');
  await expect(select).toHaveText('Lyon');
});

test('pointer selection, clearing and form validation @non-legacy', async ({ page, SelectPO }) => {
  const po = SelectPO.get();
  const select = po.trigger;
  await po.open();
  await (await po.getOption('London')).click();
  await expect(select).toHaveText('London');
  await expect(select).toHaveAttribute('aria-expanded', 'false');
  await expect(select).toBeFocused();
  await po.clearButton.click();
  await expect(select).toHaveText('Select cities');
  await expect(select).toBeFocused();
  await expect(page.getByRole('status', { name: 'Model' })).toBeEmpty();
  await page.getByRole('button', { name: 'After select' }).focus();
  await expect(page.getByText('A city is required', { exact: true })).toBeVisible();
});

test('disabled options and outside pointers never commit a candidate or steal focus @non-legacy', async ({
  page,
  SelectPO
}) => {
  const po = SelectPO.get();
  const select = po.trigger;
  await po.open();
  await (await po.getOption('Berlin')).click({ force: true });
  await expect(select).toHaveAttribute('aria-expanded', 'true');
  await expect(select).toHaveText('Select cities');
  await select.press('End');
  const viewport = page.viewportSize()!;
  await page.mouse.click(viewport.width - 1, viewport.height - 1);
  await expect(select).toHaveAttribute('aria-expanded', 'false');
  await expect(select).toHaveText('Select cities');
  await expect(page.locator('body')).toBeFocused();
});

test('panel matches the trigger width on opening and resizing without Bootstrap @non-legacy', async ({ SelectPO }) => {
  const po = SelectPO.get();
  const select = po.trigger;
  await po.open();
  const panel = await po.getPopup();
  const width = (locator: typeof select) => locator.evaluate((element) => element.getBoundingClientRect().width);
  await expect.poll(() => width(panel)).toBe(await width(select));
  await po.locatorRoot.evaluate((element) => (element.style.width = '240px'));
  await expect.poll(() => width(panel)).toBe(await width(select));
  await po.close();
  await po.open();
  await expect.poll(() => width(panel)).toBe(await width(select));
});
