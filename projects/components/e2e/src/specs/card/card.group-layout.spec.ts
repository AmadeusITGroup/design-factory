import { expect } from '@playwright/test';
import { test } from '../../test';

test('group screenshots @non-legacy', async ({ page, snapshot, setView }) => {
  for (const theme of ['light', 'dark'] as const) {
    await setView({ theme });
    await page.goto('/card/group');
    await snapshot.expect({ target: page.locator('#card-group') });
  }

  await setView({ theme: 'light', rtl: true });
  await page.goto('/card/group');
  await snapshot.expect({ target: page.locator('#card-group') });

  await setView({ rtl: false, media: 'xs' });
  await page.goto('/card/group');
  await snapshot.expect({ target: page.locator('#card-group') });
});

test('group joins cards from sm and separates stacked cards below sm @non-legacy', async ({ page, setView }) => {
  await setView({ media: 'md' });
  await page.goto('/card/group');

  const cards = page.locator('#card-group df-card-group > df-card');
  await expect(cards).toHaveCount(3);
  const firstWide = await cards.nth(0).boundingBox();
  const secondWide = await cards.nth(1).boundingBox();
  if (!firstWide || !secondWide) {
    throw new Error('Expected both cards to be visible.');
  }
  expect(Math.abs(firstWide.y - secondWide.y)).toBeLessThan(2);
  expect(secondWide.x).toBeGreaterThan(firstWide.x);

  await setView({ media: 'xs' });
  const firstNarrow = await cards.nth(0).boundingBox();
  const secondNarrow = await cards.nth(1).boundingBox();
  if (!firstNarrow || !secondNarrow) {
    throw new Error('Expected both cards to be visible on a narrow viewport.');
  }
  expect(secondNarrow.y).toBeGreaterThan(firstNarrow.y + firstNarrow.height);
  expect(Math.abs(firstNarrow.x - secondNarrow.x)).toBeLessThan(2);

  await setView({ media: 'md', rtl: true });
  await page.goto('/card/group');
  const firstRtl = await cards.nth(0).boundingBox();
  const secondRtl = await cards.nth(1).boundingBox();
  if (!firstRtl || !secondRtl) {
    throw new Error('Expected both cards to be visible in RTL.');
  }
  expect(firstRtl.x).toBeGreaterThan(secondRtl.x);
});

test('joined cards square the media corners on the sides they share @non-legacy', async ({ page, setView }) => {
  await setView({ media: 'md' });
  await page.goto('/card/group');

  const mediaRadii = await page.locator('#card-group df-card-group > df-card > img').evaluateAll((images) =>
    images.map((image) => {
      const style = getComputedStyle(image);
      return {
        start: parseFloat(style.borderTopLeftRadius),
        end: parseFloat(style.borderTopRightRadius)
      };
    })
  );
  expect(mediaRadii).toHaveLength(3);
  expect(mediaRadii[0].start).toBeGreaterThan(0);
  expect(mediaRadii[0].end).toBe(0);
  expect(mediaRadii[1]).toEqual({ start: 0, end: 0 });
  expect(mediaRadii[2].start).toBe(0);
  expect(mediaRadii[2].end).toBeGreaterThan(0);

  await setView({ media: 'xs' });
  await page.goto('/card/group');
  const stacked = await page
    .locator('#card-group df-card-group > df-card > img')
    .evaluateAll((images) => images.map((image) => parseFloat(getComputedStyle(image).borderTopLeftRadius)));
  expect(stacked.every((radius) => radius > 0)).toBe(true);
});

test('group cards pass axe and a11y snapshot @non-legacy', async ({ page, axe, snapshot }) => {
  await page.goto('/card/group');
  await axe({ selector: '#card-group' });
  await snapshot.expectA11y(page.locator('#card-group'));
});
