import { expect } from '@playwright/test';
import { analyzeAxe } from '@design-factory/playwright-testing';
import { test } from '../../test';

test.describe('axe fixture contract @non-legacy', () => {
  test('fails when axe reports violations', async ({ page, axe }) => {
    await page.setContent('<button style="width: 44px; height: 44px"></button>');

    const results = await analyzeAxe(page);
    expect(results.violations.map(({ id }) => id)).toEqual(['button-name']);
    await expect(axe()).rejects.toThrow(/violations/);
    await expect(axe({ ignoreIncomplete: ['button-name'] })).rejects.toThrow(/button-name/);
  });

  test('fails when axe reports incomplete results', async ({ page, axe }) => {
    await page.setContent('<p style="color: #777; background-color: #777">Unreadable text</p>');

    const results = await analyzeAxe(page);
    expect(results.incomplete.map(({ id }) => id)).toEqual(['color-contrast']);
    await expect(axe()).rejects.toThrow(/incomplete/);
  });

  test('collects findings across states', async ({ page, axeForStates }) => {
    await page.setContent('<button id="target" style="width: 44px; height: 44px"></button>');

    await axeForStates(page.locator('#target'), ['hover', 'focus'], { selector: '#target' });
    expect(test.info().errors).toHaveLength(2);
    expect(test.info().errors[0].message).toContain('axe in state "hover" (light, #target)');
    expect(test.info().errors[1].message).toContain('axe in state "focus" (light, #target)');
    test.fail();
  });

  test('can ignore reviewed incomplete results', async ({ page, axe }) => {
    await page.setContent(`
      <main style="display: flex; gap: 24px">
        <button aria-haspopup="true" aria-expanded="true" aria-controls="unrendered-menu" style="width: 44px; height: 44px">
          Menu
        </button>
      </main>
    `);

    const results = await analyzeAxe(page);
    expect(results.incomplete.map(({ id }) => id)).toEqual(['aria-valid-attr-value']);
    await expect(axe({ ignoreIncomplete: ['aria-valid-attr-value'] })).resolves.toBeUndefined();
  });

  test('supports the selector option', async ({ page, axe }) => {
    await page.setContent(`
      <button></button>
      <main id="scope">
        <button aria-label="Named button" style="width: 44px; height: 44px"></button>
      </main>
    `);

    await expect(axe({ selector: '#scope' })).resolves.toBeUndefined();
  });

  test('supports the exclude option', async ({ page, axe }) => {
    await page.setContent(`
      <main>
        <button id="unnamed" style="width: 44px; height: 44px"></button>
        <button aria-label="Named button" style="width: 44px; height: 44px"></button>
      </main>
    `);

    await expect(axe()).rejects.toThrow(/button-name/);
    await expect(axe({ exclude: '#unnamed' })).resolves.toBeUndefined();
  });

  test('runs the WCAG 2.2 target-size rule', async ({ page, axe }) => {
    await page.setContent(`
      <button aria-label="First" style="width: 10px; height: 10px; padding: 0"></button>
      <button aria-label="Second" style="width: 10px; height: 10px; padding: 0"></button>
    `);

    const results = await analyzeAxe(page);
    expect(results.violations.map(({ id }) => id)).toEqual(['target-size']);
    await expect(axe()).rejects.toThrow(/target-size/);
  });
});
