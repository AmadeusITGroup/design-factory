import { expect } from '@playwright/test';
import { BasePO } from './base.po';

/**
 * Shared viewport and positioning assertions for rendered floating elements, such as tooltips and popovers.
 */
export class FloatingPO extends BasePO {
  /**
   * Waits until the floating element stops moving and resizing, then checks that it is fully inside the viewport.
   * Fails if its size or position keeps changing (size change loop).
   * Retries for up to two seconds, comparing bounds 100 ms apart with sub-pixel tolerance.
   * Requires a visible element and a configured viewport.
   */
  async expectStableInViewport(): Promise<void> {
    const element = this.locatorRoot;
    await expect(element).toBeVisible();

    // The position is computed asynchronously: wait for two boxes taken 100ms apart to match,
    // with a sub-pixel tolerance to stay robust against rounding in the browser layout.
    let box = (await element.boundingBox())!;
    await expect(async () => {
      const previousBox = box;
      await this._page.waitForTimeout(100);
      box = (await element.boundingBox())!;
      expect(box.x).toBeCloseTo(previousBox.x, 0);
      expect(box.y).toBeCloseTo(previousBox.y, 0);
      expect(box.width).toBeCloseTo(previousBox.width, 0);
      expect(box.height).toBeCloseTo(previousBox.height, 0);
    }).toPass({ timeout: 2000 });

    const viewport = this._page.viewportSize()!;
    expect(box.x).toBeGreaterThanOrEqual(0);
    expect(box.y).toBeGreaterThanOrEqual(0);
    expect(box.x + box.width).toBeLessThanOrEqual(viewport.width);
    expect(box.y + box.height).toBeLessThanOrEqual(viewport.height);
  }
}
