import { expect } from '@playwright/test';
import { test } from '../../test';

test('button cards and interactive states in both themes @non-legacy', async ({ page, snapshot, setView }) => {
  for (const theme of ['light', 'dark'] as const) {
    await setView({ theme });
    await page.goto('/card/button');
    await snapshot.expect({ target: page.locator('#card-button') });

    const card = page.locator('#interactive-card');
    await snapshot.expectForStates(card, ['hover', 'focus', 'focus:hover', 'active'], {
      target: card,
      padding: 16
    });
  }
});

test('card button is one native button around phrasing content @non-legacy', async ({ page }) => {
  await page.goto('/card/button');

  const button = page.locator('#interactive-card');
  await expect(page.getByRole('button', { name: /View itinerary/ })).toHaveCount(1);
  await expect(button).toHaveJSProperty('tagName', 'BUTTON');
  await expect(button).toHaveClass(/df-card/);
  await expect(button.locator('df-card-header')).toHaveText('View itinerary');
  await expect(button).toHaveAccessibleName(
    'View itinerary See the flights and dates for your upcoming trip. Departing next week'
  );
  await expect(button.locator('h1, h2, h3, h4, h5, h6, p, df-card-actions, button, a, input')).toHaveCount(0);

  await button.click();
  await expect(page.locator('#interactive-clicks')).toHaveText('Card clicks: 1');
  await button.locator('.card-description').click();
  await expect(page.locator('#interactive-clicks')).toHaveText('Card clicks: 2');
  await button.focus();
  await expect(button).toBeFocused();
  await page.keyboard.press('Space');
  await expect(page.locator('#interactive-clicks')).toHaveText('Card clicks: 3');
  await page.keyboard.press('Enter');
  await expect(page.locator('#interactive-clicks')).toHaveText('Card clicks: 4');

  const disabled = page.locator('#disabled-card');
  await expect(disabled).toBeDisabled();
  await expect(disabled.locator('.card-description')).toHaveText(
    'This trip has ended and its itinerary is no longer available.'
  );
  await disabled.evaluate((element) => (element as HTMLButtonElement).click());
  await expect(page.locator('#interactive-clicks')).toHaveText('Card clicks: 4');
  await disabled.locator('df-card-header').click({ force: true });
  await expect(page.locator('#interactive-clicks')).toHaveText('Card clicks: 4');
  await disabled.locator('.card-description').click({ force: true });
  await expect(page.locator('#interactive-clicks')).toHaveText('Card clicks: 4');
  const disabledBounds = await disabled.boundingBox();
  if (!disabledBounds) {
    throw new Error('Expected the disabled card to be visible.');
  }
  await page.mouse.click(disabledBounds.x + disabledBounds.width / 2, disabledBounds.y + disabledBounds.height / 2);
  await expect(page.locator('#interactive-clicks')).toHaveText('Card clicks: 4');
});

test('stretched cards keep their native button hit area and disabled behavior @non-legacy', async ({ page }) => {
  await page.goto('/card/button');

  for (const id of ['interactive-card', 'disabled-card']) {
    const card = page.locator(`#${id}`);
    await card.evaluate((element) => {
      if (!(element instanceof HTMLElement)) {
        throw new Error('Expected the card to be an HTML element.');
      }
      element.style.blockSize = '300px';
    });
    const hit = await card.evaluate((element) => {
      const bounds = element.getBoundingClientRect();
      const x = bounds.left + bounds.width / 2;
      const y = bounds.bottom - 8;
      return { x, y, insideButton: document.elementFromPoint(x, y)?.closest('button') === element };
    });
    expect(hit.insideButton).toBe(true);
    await page.mouse.click(hit.x, hit.y);
    await expect(page.locator('#interactive-clicks')).toHaveText('Card clicks: 1');
  }
});

test('joined button card focus stays visible over neighboring cards @non-legacy', async ({
  page,
  snapshot,
  setView
}) => {
  const views = [
    { media: 'md', rtl: false, suffix: 'wide' },
    { media: 'md', rtl: true, suffix: 'wide-rtl' },
    { media: 'xs', rtl: false, suffix: 'stacked' }
  ] as const;

  for (const theme of ['light', 'dark'] as const) {
    for (const view of views) {
      if (theme === 'dark' && view.rtl) {
        continue;
      }
      await setView({ theme, media: view.media, rtl: view.rtl });
      await page.goto('/card/button');
      const button = page.locator('#joined-first-card');
      await page.keyboard.press('Tab');
      await button.focus();
      await expect(button).toBeFocused();
      await snapshot.expect({ target: page.locator('#card-button-joined'), suffix: view.suffix });
    }
  }
});

test('button cards pass axe and a11y snapshot @non-legacy', async ({ page, axe, snapshot, setView }) => {
  for (const theme of ['light', 'dark'] as const) {
    await setView({ theme });
    await page.goto('/card/button');
    await axe({ selector: '#card-button' });
    await axe({ selector: '#card-button-joined' });
  }
  await snapshot.expectA11y(page.locator('#card-button'));
});
