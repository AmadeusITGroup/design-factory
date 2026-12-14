import { expect } from '@playwright/test';
import { test } from '../../test';

test('basic screenshots', async ({ legacy, page, snapshot, CarouselPO }) => {
  const carousel = CarouselPO.get();
  const target = page.locator('#carousel-example');

  await page.goto(legacy ? '/carousel/basic' : '/carousel/basic?caption=full');
  await snapshot.expect({ target });
  await snapshot.expectForStates(carousel.previous, ['hover'], {
    crop: { target: legacy ? carousel.previous.locator('.carousel-control-prev-icon') : carousel.previous, padding: 4 },
    suffix: 'previous'
  });
  await snapshot.expectForStates(carousel.next, ['hover'], {
    crop: { target: legacy ? carousel.next.locator('.carousel-control-next-icon') : carousel.next, padding: 4 },
    suffix: 'next'
  });
});

test('basic dark screenshot', async ({ legacy, page, snapshot, setView }) => {
  await setView({ theme: 'dark' });
  await page.goto(legacy ? '/carousel/basic' : '/carousel/basic?caption=full');
  await snapshot.expect({ target: page.locator('#carousel-example') });
});

test('no controls screenshot @legacy', async ({ page, snapshot }) => {
  await page.goto('/carousel/no-controls');
  await snapshot.expect({ target: page.locator('#carousel-example'), suffix: 'no-controls' });
});

test('renders arrows, indicators and slides', async ({ page, CarouselPO }) => {
  await page.goto('/carousel/basic');
  const carousel = CarouselPO.get();

  await expect(carousel.previous).toHaveCount(1);
  await expect(carousel.next).toHaveCount(1);
  await expect(carousel.indicators).toHaveCount(3);
  await expect(carousel.slides).toHaveCount(3);
  await expect(carousel.visibleSlides).toHaveCount(1);
});

test('caption query parameter selects the visible content @non-legacy @angular', async ({ page }) => {
  for (const [query, titleCount, descriptionCount] of [
    ['', 0, 0],
    ['?caption=title', 1, 0],
    ['?caption=full', 1, 1]
  ] as const) {
    await page.goto(`/carousel/basic${query}`);
    await expect(page.locator('.df-carousel-caption-title')).toHaveCount(titleCount);
    await expect(page.locator('.df-carousel-caption-description')).toHaveCount(descriptionCount);
  }
});

test('basic rtl screenshot @non-legacy @angular', async ({ page, resetPage, snapshot, setView }) => {
  await setView({ rtl: true });
  await page.goto('/carousel/basic?caption=full');
  // The carousel reads the page direction when it is created
  await resetPage();
  await snapshot.expect({ target: page.locator('#carousel-example') });
});
