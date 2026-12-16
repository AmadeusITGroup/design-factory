import { expect, type Locator, type Page } from '@playwright/test';
import { test } from '../../test';

async function drag(page: Page, viewport: Locator, distance: number) {
  const box = (await viewport.boundingBox())!;
  const y = box.y + box.height / 2;
  await page.mouse.move(box.x + box.width / 2, y);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width / 2 + distance, y, { steps: 20 });
  await page.mouse.up();
}

test('arrows and indicators @non-legacy @angular', async ({ page, CarouselPO }) => {
  await page.goto('/carousel/basic?loop=false');
  const carousel = CarouselPO.get();

  await expect(carousel.previous).toHaveCount(0);
  await carousel.next.click();
  await expect(carousel.indicators.nth(1)).toHaveAttribute('aria-selected', 'true');
  await expect(carousel.visibleSlides).toHaveAccessibleName('2 of 3');
  await expect(carousel.previous).toHaveCount(1);

  await carousel.indicators.nth(2).click();
  await expect(carousel.indicators.nth(2)).toHaveAttribute('aria-selected', 'true');
  await expect(carousel.next).toHaveCount(0);
  await expect(carousel.previous).toHaveCount(1);
});

test('swipe @non-legacy @angular', async ({ page, CarouselPO }) => {
  await page.goto('/carousel/basic?loop=false');
  const carousel = CarouselPO.get();
  const viewport = carousel.locatorRoot.locator('.df-carousel-viewport');

  // Swipe needs Embla, which starts after the first render and sets an inline transform on the container
  await expect(carousel.locatorRoot.locator('.df-carousel-container')).toHaveAttribute('style', /translate3d/);

  // A drag over most of the slide does not depend on the speed of the mouse, which varies with the load of the runner
  const width = (await viewport.boundingBox())!.width;
  await drag(page, viewport, -width * 0.8);
  await expect(carousel.indicators.nth(1)).toHaveAttribute('aria-selected', 'true');
});

test('keyboard @non-legacy @angular', async ({ page, resetPage, setView, CarouselPO }) => {
  for (const rtl of [false, true]) {
    await setView({ rtl });
    await page.goto('/carousel/basic');
    await resetPage();
    const carousel = CarouselPO.get();

    await carousel.indicators.nth(0).focus();
    await page.keyboard.press(rtl ? 'ArrowLeft' : 'ArrowRight');
    await expect(carousel.indicators.nth(1)).toHaveAttribute('aria-selected', 'true');
    await expect(carousel.indicators.nth(1)).toBeFocused();

    await page.keyboard.press('End');
    await expect(carousel.indicators.nth(2)).toHaveAttribute('aria-selected', 'true');
    await page.keyboard.press('Home');
    await expect(carousel.indicators.nth(0)).toHaveAttribute('aria-selected', 'true');
  }
});

test('slides are not in the tab order @non-legacy @angular', async ({ page, CarouselPO }) => {
  await page.goto('/carousel/basic');
  const carousel = CarouselPO.get();

  // Only the arrows and the selected indicator take the focus
  await carousel.indicators.nth(0).focus();
  await page.keyboard.press('Tab');
  await expect(carousel.locatorRoot.locator(':focus')).toHaveCount(0);
  await expect(carousel.locatorRoot.locator('df-carousel-slide[tabindex]')).toHaveCount(0);
  await expect(carousel.locatorRoot.locator('df-carousel-slide[inert]')).toHaveCount(2);
});
