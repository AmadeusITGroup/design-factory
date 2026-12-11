import { expect } from '@playwright/test';
import { test } from '../../test';

const legacyIds = ['primary', 'success'] as const;

test('basic screenshots @legacy', async ({ page, snapshot, setView }) => {
  for (const theme of ['light', 'dark'] as const) {
    for (const checked of [false, true]) {
      await setView({ media: 'xs', theme });
      await page.goto(`/toggle/basic${checked ? '?checked=1' : ''}`);
      for (const id of legacyIds) {
        await snapshot.expect({
          target: page.locator(`#${id}`),
          suffix: `${id}-${checked ? 'on' : 'off'}`
        });
      }
    }
  }

  for (const checked of [false, true]) {
    await setView({ media: 'xs', theme: 'light', rtl: true });
    await page.goto(`/toggle/basic${checked ? '?checked=1' : ''}`);
    await snapshot.expect({
      target: page.locator('#primary'),
      suffix: `primary-${checked ? 'on' : 'off'}`
    });
  }
});

test('basic state screenshots @legacy', async ({ page, snapshot, setView }) => {
  await setView({ media: 'xs' });
  await page.goto('/toggle/basic');

  for (const id of legacyIds) {
    const cell = page.locator(`#${id}`);
    const input = cell.locator('input.form-check-input');
    await snapshot.expectForStates(input, ['focus', 'hover', 'focus:hover'] as const, {
      target: cell,
      suffix: id
    });
  }

  await setView({ media: 'xs', theme: 'dark' });
  await page.goto('/toggle/basic');
  for (const id of legacyIds) {
    const cell = page.locator(`#${id}`);
    const input = cell.locator('input.form-check-input');
    await snapshot.expectForStates(input, ['focus'] as const, {
      target: cell,
      suffix: id
    });
  }

  for (const theme of ['light', 'dark'] as const) {
    await setView({ media: 'xs', theme });
    await page.goto('/toggle/basic?checked=1');
    for (const id of legacyIds) {
      const cell = page.locator(`#${id}`);
      const input = cell.locator('input.form-check-input');
      await snapshot.expectForStates(input, ['focus'] as const, {
        target: cell,
        suffix: `${id}-on`
      });
    }
  }
});

test('basic keyboard interaction @legacy', async ({ page, setView }) => {
  await setView({ media: 'xs' });
  await page.goto('/toggle/basic');

  const input = page.locator('#primary input.form-check-input');
  await input.focus();
  await expect(input).toBeFocused();
  await expect(input).not.toBeChecked();

  await page.keyboard.press('Space');
  await expect(input).toBeChecked();

  await page.keyboard.press('Space');
  await expect(input).not.toBeChecked();
});

test('basic axe and a11y snapshot @legacy', async ({ page, axe, snapshot, setView }) => {
  await setView({ media: 'xs' });
  await page.goto('/toggle/basic');
  await axe();
  await setView({ media: 'xs', theme: 'dark' });
  await axe();
  await snapshot.expectA11y();
});

test('basic screenshots @non-legacy', async ({ page, snapshot, setView }) => {
  for (const theme of ['light', 'dark'] as const) {
    for (const checked of [false, true]) {
      await setView({ media: 'xs', theme });
      await page.goto(`/toggle/basic${checked ? '?checked=1' : ''}`);
      await snapshot.expect({
        target: page.locator('#primary'),
        suffix: `primary-${checked ? 'on' : 'off'}`
      });
    }
  }

  for (const checked of [false, true]) {
    await setView({ media: 'xs', theme: 'light', rtl: true });
    await page.goto(`/toggle/basic${checked ? '?checked=1' : ''}`);
    await snapshot.expect({
      target: page.locator('#primary'),
      suffix: `primary-${checked ? 'on' : 'off'}`
    });
  }
});

test('basic state screenshots @non-legacy', async ({ page, snapshot, setView }) => {
  await setView({ media: 'xs' });
  await page.goto('/toggle/basic');

  const cell = page.locator('#primary');
  const input = cell.locator('input.df-toggle-input');
  await snapshot.expectForStates(input, ['focus', 'hover', 'focus:hover'] as const, {
    target: cell,
    suffix: 'primary'
  });

  await setView({ media: 'xs', theme: 'dark' });
  await page.goto('/toggle/basic');
  await snapshot.expectForStates(input, ['focus'] as const, {
    target: cell,
    suffix: 'primary'
  });

  for (const theme of ['light', 'dark'] as const) {
    await setView({ media: 'xs', theme });
    await page.goto('/toggle/basic?checked=1');
    await snapshot.expectForStates(input, ['focus'] as const, {
      target: cell,
      suffix: 'primary-on'
    });
  }
});

test('basic keyboard interaction @non-legacy', async ({ page, setView }) => {
  await setView({ media: 'xs' });
  await page.goto('/toggle/basic');

  const input = page.locator('#primary input.df-toggle-input');
  await input.focus();
  await expect(input).toBeFocused();
  await expect(input).not.toBeChecked();

  await page.keyboard.press('Space');
  await expect(input).toBeChecked();

  await page.keyboard.press('Space');
  await expect(input).not.toBeChecked();
});

test('basic axe and a11y snapshot @non-legacy', async ({ page, axe, snapshot, setView }) => {
  await setView({ media: 'xs' });
  await page.goto('/toggle/basic');
  await axe();
  await setView({ media: 'xs', theme: 'dark' });
  await axe();
  await snapshot.expectA11y();
});
