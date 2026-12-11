import { expect } from '@playwright/test';
import { test } from '../../test';

test('basic screenshots @non-legacy', async ({ page, snapshot, setView }) => {
  for (const theme of ['light', 'dark'] as const) {
    await setView({ theme });
    await page.goto('/card/basic');
    await snapshot.expect({ target: page.locator('#card-basic') });
  }
});

test('base layout stays scoped to its variants @non-legacy', async ({ page }) => {
  await page.goto('/card/basic');

  for (const id of ['static-card', 'borderless-card', 'padded-image-card']) {
    const card = page.locator(`#${id}`);
    await expect(card).toHaveCSS('display', 'flex');
    await expect(card).toHaveCSS('flex-direction', 'column');
    await expect(card).toHaveCSS('position', 'static');
    await expect(card).toHaveCSS('overflow', 'hidden');
  }

  const imageCard = page.locator('#image-card');
  await expect(imageCard).toHaveCSS('display', 'flex');
  await expect(imageCard).toHaveCSS('flex-direction', 'column');
  await expect(imageCard).toHaveCSS('position', 'static');
  await expect(imageCard).toHaveCSS('overflow', 'hidden');
});

test('flush media follows the inner edge of the card border @non-legacy', async ({ page }) => {
  await page.goto('/card/basic');

  const readRadii = (selector: string) =>
    page.locator(selector).evaluate((card) => {
      const cardStyle = getComputedStyle(card);
      const media = getComputedStyle(card.querySelector('.df-card-media')!);
      return {
        card: parseFloat(cardStyle.borderTopLeftRadius),
        border: parseFloat(cardStyle.borderTopWidth),
        mediaTop: parseFloat(media.borderTopLeftRadius),
        mediaBottom: parseFloat(media.borderBottomLeftRadius)
      };
    });

  const bordered = await readRadii('#image-card');
  expect(bordered.border).toBeGreaterThan(0);
  expect(bordered.mediaTop).toBe(bordered.card - bordered.border);
  expect(bordered.mediaBottom).toBe(0);

  await page.locator('#image-card').evaluate((card) => card.classList.add('df-card-borderless'));
  const borderless = await readRadii('#image-card');
  expect(borderless.border).toBe(0);
  expect(borderless.mediaTop).toBe(borderless.card);
});

test('content projection and static card semantics @non-legacy', async ({ page }) => {
  await page.goto('/card/basic');

  const staticCard = page.locator('#static-card');
  await expect(staticCard.getByRole('heading', { name: 'Booking details' })).toBeVisible();
  await expect(staticCard.getByRole('button')).toHaveCount(0);
  expect(await staticCard.evaluate((element) => element.tabIndex)).toBe(-1);
  await expect(staticCard.locator('.df-card-media')).toHaveCount(0);
  await expect(staticCard.locator('[data-testid="extra-content"]')).toHaveText('Confirmation available');

  const imageCard = page.locator('#image-card');
  await expect(imageCard.locator('.df-card-media')).toHaveAttribute('alt', 'Illustrated mountain landscape');
  const projectedOrder = await imageCard
    .locator('.df-card-media, df-card-header, df-card-body, df-card-actions')
    .evaluateAll((elements) => elements.map((element) => element.tagName));
  expect(projectedOrder).toEqual(['IMG', 'DF-CARD-HEADER', 'DF-CARD-BODY', 'DF-CARD-ACTIONS']);

  await expect(imageCard.locator('df-card-actions > button.df-btn')).toHaveCount(2);
  await expect(imageCard.getByRole('button', { name: 'Share article' })).toHaveAttribute('appearance', 'outline');
  await expect(imageCard.locator('df-card-header df-card-subtitle')).toHaveText('A short subtitle');
  await imageCard.getByRole('button', { name: 'Read article' }).click();
  await expect(page.locator('#action-clicks')).toHaveText('Action clicks: 1');
  await imageCard.getByRole('button', { name: 'Share article' }).click();
  await expect(page.locator('#secondary-action-clicks')).toHaveText('Share clicks: 1');
});

test('subtitle and caption typography does not depend on header placement @non-legacy', async ({ page }) => {
  await page.goto('/card/basic');
  const card = page.locator('#image-card');
  const subtitle = card.locator('df-card-subtitle');
  const caption = card.locator('df-card-caption');
  await expect(subtitle).toHaveText('A short subtitle');
  await expect(caption).toHaveText('Updated yesterday');

  const typography = await card.evaluate((element) => {
    const readTypography = (selector: string) => {
      const part = element.querySelector(selector);
      if (!part) {
        throw new Error(`Expected ${selector} in the image card.`);
      }
      const style = getComputedStyle(part);
      return {
        fontSize: style.fontSize,
        lineHeight: style.lineHeight,
        fontWeight: style.fontWeight,
        color: style.color
      };
    };
    return { subtitle: readTypography('df-card-subtitle'), caption: readTypography('df-card-caption') };
  });
  expect(typography.subtitle.fontSize).not.toBe(typography.caption.fontSize);

  await card.evaluate((element) => {
    const header = element.querySelector('df-card-header');
    const body = element.querySelector('df-card-body');
    const subtitle = element.querySelector('df-card-subtitle');
    const caption = element.querySelector('df-card-caption');
    if (!header || !body || !subtitle || !caption) {
      throw new Error('Expected the image card content parts.');
    }
    header.append(caption);
    body.append(subtitle);
  });

  for (const [part, style] of [
    [subtitle, typography.subtitle],
    [caption, typography.caption]
  ] as const) {
    await expect(part).toHaveCSS('font-size', style.fontSize);
    await expect(part).toHaveCSS('line-height', style.lineHeight);
    await expect(part).toHaveCSS('font-weight', style.fontWeight);
    await expect(part).toHaveCSS('color', style.color);
  }
});

test('basic cards pass axe and a11y snapshot @non-legacy', async ({ page, axe, snapshot, setView }) => {
  for (const theme of ['light', 'dark'] as const) {
    await setView({ media: 'sm', theme });
    await page.goto('/card/basic');
    await axe({ selector: '#card-basic' });
  }
  await snapshot.expectA11y(page.locator('#card-basic'));
});
