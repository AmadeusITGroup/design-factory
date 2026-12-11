import { DfLoaderLegacyPO } from '@design-factory/page-objects';
import { expect } from '@playwright/test';
import { test } from '../../test';

const themes = ['light', 'dark'] as const;

test.describe('loader @legacy', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/progressindicator/loader');
  });

  test('standalone and button spinners', async ({ page, setView, snapshot, axe }) => {
    const sizes = page.locator('#loader-sizes');
    const buttons = page.locator('#loader-buttons');
    for (const theme of themes) {
      await setView({ theme });
      await snapshot.expect({ crop: { target: sizes, padding: 8 }, suffix: 'sizes' });
      await snapshot.expect({ crop: { target: buttons, padding: 8 }, suffix: 'buttons' });
      await axe({ selector: '#loader-sizes, #loader-buttons' });
    }
  });

  test('announces loading without exposing decorative button spinners', async ({ page, snapshot }) => {
    const button = page.locator('#loader-buttons').getByRole('button').first();
    const buttonSpinner = new DfLoaderLegacyPO(button);
    await expect(buttonSpinner.locatorRoot).toHaveAttribute('aria-hidden', 'true');
    await snapshot.expectA11y(page.locator('#loader-examples'));
  });
});

test('announces loading with an accessible label', async ({ page, setView, LoaderPO, axe }) => {
  await setView({ media: 'xs', height: 300 });
  await page.goto('/progressindicator/loader?scenario=label');
  await expect(LoaderPO.get(0).indicator).toHaveAccessibleName('Loading flights');
  await expect(LoaderPO.get(1).indicator).toHaveAccessibleName('Loading booking');
  await axe();
});

test.describe('loader @non-legacy', () => {
  test('exposes indeterminate progress semantics', async ({ page, setView, LoaderPO, snapshot }) => {
    await setView({ media: 'xs', height: 300 });
    await page.goto('/progressindicator/loader');
    const labelled = LoaderPO.get(0).indicator;
    await expect(labelled).toHaveRole('progressbar');
    await expect(labelled).not.toHaveAttribute('aria-valuenow', /.*/);
    await snapshot.expectA11y();
  });

  test('animates from a dot to the full logo and slows down for reduced motion', async ({
    page,
    setView,
    LoaderPO
  }) => {
    await setView({ media: 'xs', height: 300 });
    await page.goto('/progressindicator/loader');
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    const icon = LoaderPO.get().indicator.locator('.df-loader-icon');
    await expect(icon).toHaveCSS('animation-duration', '2.1s');
    const frames = await LoaderPO.get().indicator.evaluate((element) => {
      const disc = element.querySelector('circle')!;
      const letter = element.querySelector('path')!;
      const animations = element.getAnimations({ subtree: true });
      const sample = (time: number) => {
        for (const animation of animations) {
          animation.pause();
          animation.currentTime = time;
        }
        return {
          disc: disc.getBoundingClientRect().width,
          letter: letter.getBoundingClientRect().width,
          opacity: getComputedStyle(letter).opacity
        };
      };
      return { dot: sample(0), logo: sample(800), overshoot: sample(600), shrunk: sample(1600), held: sample(2000) };
    });
    expect(frames.dot.disc / frames.logo.disc).toBeCloseTo(15 / 38, 3);
    expect(frames.dot.letter / frames.logo.letter).toBeCloseTo(15 / 38, 3);
    expect(frames.dot.opacity).toBe('0');
    expect(frames.logo.opacity).toBe('1');
    expect(frames.overshoot.disc).toBeGreaterThan(frames.logo.disc);
    expect(frames.overshoot.letter).toBeGreaterThan(frames.logo.letter);
    expect(frames.shrunk.disc).toBeCloseTo(frames.dot.disc, 2);
    expect(frames.shrunk.opacity).toBe('0');
    expect(frames.held.disc).toBeCloseTo(frames.dot.disc, 2);
    expect(frames.held.opacity).toBe('0');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await expect(icon).toHaveCSS('animation-duration', '4s');
  });

  test('standalone visual variants', async ({ page, setView, snapshot, axe }) => {
    await setView({ media: 'xs', height: 300 });
    await page.goto('/progressindicator/loader');
    for (const theme of themes) {
      await setView({ theme, height: 300 });
      await snapshot.expect({
        crop: { target: page.locator('#loader-sizes df-loader'), padding: 8 },
        suffix: 'loader'
      });
      await axe();
    }
  });

  test('custom decorative icon', async ({ page, setView, LoaderPO, snapshot, axe }) => {
    await setView({ media: 'xs', height: 300 });
    await page.goto('/progressindicator/loader?scenario=custom');
    const indicator = LoaderPO.get().indicator;
    await expect(indicator).toHaveAccessibleName('Loading flights');
    await expect(indicator.locator('path')).toHaveCSS('animation-name', 'none');
    for (const theme of themes) {
      await setView({ theme, height: 300 });
      await snapshot.expect({ crop: { target: indicator, padding: 8 }, suffix: 'custom-icon' });
      await axe();
    }
  });
});
