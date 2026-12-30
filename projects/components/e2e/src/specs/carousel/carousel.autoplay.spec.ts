import { expect, type Locator } from '@playwright/test';
import { test } from '../../test';

// Index of the selected indicator
function activePage(indicators: Locator) {
  return indicators.evaluateAll((elements) => elements.findIndex((element) => element.ariaSelected === 'true'));
}

test('autoplay screenshot @non-legacy @angular', async ({ page, snapshot }) => {
  await page.goto('/carousel/autoplay');
  await snapshot.expect({ target: page.locator('#carousel-example') });
});

test('autoplay delay query parameter can disable autoplay @non-legacy @angular', async ({ page, CarouselPO }) => {
  await page.goto('/carousel/autoplay?delay=0');
  await expect(CarouselPO.get().locatorRoot.locator('.df-carousel-rotation')).toHaveCount(0);
});

test('autoplay rotates @non-legacy @angular', async ({ page, CarouselPO }) => {
  await page.goto('/carousel/autoplay?delay=300');
  const carousel = CarouselPO.get();

  await expect(carousel.indicators.nth(1)).toHaveAttribute('aria-selected', 'true');
  await expect(carousel.locatorRoot.locator('.df-carousel-container')).toHaveAttribute('aria-live', 'off');

  await expect.poll(() => activePage(carousel.indicators)).not.toBe(1);
});

test('autoplay pauses on hover @non-legacy @angular', async ({ page, CarouselPO }) => {
  await page.goto('/carousel/autoplay?delay=300');
  const carousel = CarouselPO.get();

  await carousel.locatorRoot.locator('.df-carousel-viewport').hover();
  const hoveredPage = await activePage(carousel.indicators);
  await page.waitForTimeout(600);
  expect(await activePage(carousel.indicators)).toBe(hoveredPage);

  await page.mouse.move(0, 0);
  await expect.poll(() => activePage(carousel.indicators)).not.toBe(hoveredPage);
});

test('keyboard focus stops autoplay @non-legacy @angular', async ({ page, CarouselPO }) => {
  await page.goto('/carousel/autoplay?delay=300');
  const carousel = CarouselPO.get();

  await carousel.indicators.nth(2).focus();
  await expect(carousel.locatorRoot.locator('.df-carousel-container')).toHaveAttribute('aria-live', 'polite');
  const stoppedPage = await activePage(carousel.indicators);
  await page.waitForTimeout(600);
  expect(await activePage(carousel.indicators)).toBe(stoppedPage);
});

test('play/pause button toggles autoplay @non-legacy @angular', async ({ page, CarouselPO }) => {
  await page.goto('/carousel/autoplay?delay=300');
  const carousel = CarouselPO.get();
  const rotation = carousel.locatorRoot.locator('.df-carousel-rotation');

  await expect(rotation).toHaveAccessibleName('Stop automatic slide show');
  await rotation.click();
  await expect(rotation).toHaveAccessibleName('Start automatic slide show');
  await expect(carousel.locatorRoot.locator('.df-carousel-container')).toHaveAttribute('aria-live', 'polite');

  // Move the pointer off the carousel so only the paused state can hold the rotation
  await page.mouse.move(0, 0);
  const pausedPage = await activePage(carousel.indicators);
  await page.waitForTimeout(600);
  expect(await activePage(carousel.indicators)).toBe(pausedPage);

  await rotation.click();
  await page.mouse.move(0, 0);
  await expect.poll(() => activePage(carousel.indicators)).not.toBe(pausedPage);
});
