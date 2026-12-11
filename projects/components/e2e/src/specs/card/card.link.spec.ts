import { expect } from '@playwright/test';
import { test } from '../../test';

test('link cards and interactive states in both themes @non-legacy', async ({ page, snapshot, setView }) => {
  for (const theme of ['light', 'dark'] as const) {
    await setView({ theme });
    await page.goto('/card/link');
    await snapshot.expect({ target: page.locator('#card-link') });

    const card = page.locator('#interactive-card');
    await snapshot.expectForStates(card, ['hover', 'focus', 'focus:hover', 'active'], {
      target: card,
      padding: 16
    });
  }
});

test('card link is one native anchor around phrasing content @non-legacy', async ({ page }) => {
  await page.goto('/card/link');

  const link = page.locator('#interactive-card');
  await expect(page.getByRole('link', { name: /View itinerary/ })).toHaveCount(1);
  await expect(link).toHaveJSProperty('tagName', 'A');
  await expect(link).toHaveClass(/df-card/);
  await expect(link).toHaveClass(/df-card-link/);
  await expect(link).toHaveAttribute('href', '/card/basic');
  await expect(link.locator('df-card-header')).toHaveText('View itinerary');
  await expect(link).toHaveAccessibleName(
    'View itinerary See the flights and dates for your upcoming trip. Departing next week'
  );
  await expect(link.locator('h1, h2, h3, h4, h5, h6, p, df-card-actions, button, a, input')).toHaveCount(0);

  await expect(link).not.toHaveAttribute('aria-disabled', 'true');
  await expect(link).not.toHaveAttribute('tabindex', '-1');
  const navigated = await link.evaluate((element) => {
    let defaultPrevented = false;
    const onClick = (event: Event) => {
      defaultPrevented = event.defaultPrevented;
      event.preventDefault();
    };
    element.addEventListener('click', onClick, { once: true });
    (element as HTMLAnchorElement).click();
    return !defaultPrevented;
  });
  expect(navigated).toBe(true);

  await link.focus();
  await expect(link).toBeFocused();
});

test('disabled link card blocks navigation and leaves the tab order @non-legacy', async ({ page }) => {
  await page.goto('/card/link');

  const disabled = page.locator('#disabled-card');
  await expect(disabled).toHaveAttribute('aria-disabled', 'true');
  await expect(disabled).toHaveAttribute('tabindex', '-1');

  // The host blocks activation in the capture phase, so a real click never reaches the anchor default.
  const clickNavigated = await disabled.evaluate((element) => {
    let navigated = false;
    const onClick = (event: Event) => {
      navigated = !event.defaultPrevented;
    };
    element.addEventListener('click', onClick);
    (element as HTMLAnchorElement).click();
    element.removeEventListener('click', onClick);
    return navigated;
  });
  expect(clickNavigated).toBe(false);

  const keyNavigated = await disabled.evaluate((element) => {
    let navigated = false;
    const onKeydown = (event: Event) => {
      navigated = !event.defaultPrevented;
    };
    element.addEventListener('keydown', onKeydown);
    element.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', cancelable: true, bubbles: true }));
    element.removeEventListener('keydown', onKeydown);
    return navigated;
  });
  expect(keyNavigated).toBe(false);
});

test('stretched link cards keep the whole card as the hit area @non-legacy', async ({ page }) => {
  await page.goto('/card/link');

  const card = page.locator('#interactive-card');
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
    return { x, y, insideLink: document.elementFromPoint(x, y)?.closest('a') === element };
  });
  expect(hit.insideLink).toBe(true);

  // A real click at the far corner of the stretched card must land on the anchor, not a child.
  const clickedAnchor = await card.evaluate((element, point) => {
    let reached = false;
    const onClick = (event: Event) => {
      reached = event.currentTarget === element;
      event.preventDefault();
    };
    element.addEventListener('click', onClick, { once: true });
    const target = document.elementFromPoint(point.x, point.y) as HTMLElement | null;
    target?.click();
    return reached;
  }, hit);
  expect(clickedAnchor).toBe(true);
});

test('visited link cards render like unvisited ones @non-legacy', async ({ page, snapshot }) => {
  await page.goto('/card/link');
  const card = page.locator('#interactive-card');
  const unvisited = await card.screenshot();
  await card.hover();
  const unvisitedHover = await card.screenshot();
  await page.mouse.move(0, 0);

  // Browsers hide :visited from scripts, so force it through CDP and compare pixels
  await snapshot.withVisitedState(card, async () => {
    expect(await card.screenshot()).toEqual(unvisited);
    await card.hover();
    expect(await card.screenshot()).toEqual(unvisitedHover);
  });
});

test('link cards hide the global external-link icon @non-legacy', async ({ page }) => {
  await page.goto('/card/link');
  const card = page.locator('#interactive-card');

  for (const href of ['https://example.com/', 'mailto:someone@example.com']) {
    await card.evaluate((element, value) => element.setAttribute('href', value), href);
    await expect.poll(() => card.evaluate((element) => getComputedStyle(element, '::after').display)).toBe('none');
  }
});

test('link cards pass axe and a11y snapshot @non-legacy', async ({ page, axe, snapshot, setView }) => {
  for (const theme of ['light', 'dark'] as const) {
    await setView({ theme });
    await page.goto('/card/link');
    await axe({ selector: '#card-link' });
  }
  await snapshot.expectA11y(page.locator('#card-link'));
});
