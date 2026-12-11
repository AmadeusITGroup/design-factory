import { expect } from '@playwright/test';
import { test } from '../../test';

test(`valueChange emits on single slider @non-legacy`, async ({ page, SliderPO }) => {
  await page.goto('/slider/output');

  const handle = SliderPO.get(0).handles.first();
  const output = page.locator('#single-output');

  // Before any interaction, no value has been emitted
  await expect(output).toHaveText('null');

  // Move the handle from 50 to 51
  await handle.focus();
  await handle.press('ArrowRight');
  await expect(output).toHaveText('51');
});

test(`valueChange emits on range slider @non-legacy`, async ({ page, SliderPO }) => {
  await page.goto('/slider/output');

  const handles = SliderPO.get(1).handles;
  const output = page.locator('#range-output');

  // Before any interaction, no value has been emitted
  await expect(output).toHaveText('null');

  // Move the first handle (20) to 21
  await handles.first().focus();
  await handles.first().press('ArrowRight');
  await expect(output).toHaveText('[ 21, 80 ]');

  // Move the second handle (80) to 79
  await handles.nth(1).focus();
  await handles.nth(1).press('ArrowLeft');
  await expect(output).toHaveText('[ 21, 79 ]');
});
