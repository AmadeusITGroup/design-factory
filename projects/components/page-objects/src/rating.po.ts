import { expect, Locator } from '@playwright/test';
import { BasePO } from './base.po';

type RatingKeyboardKey = 'ArrowLeft' | 'ArrowRight' | 'ArrowUp' | 'ArrowDown' | 'Home' | 'End' | 'PageDown' | 'PageUp';

type RatingAria = {
  min?: number;
  max?: number;
  now?: number;
  valueText?: string | RegExp;
};

/** Shared locators and behavior for Rating page objects. */
export abstract class RatingPO extends BasePO {
  protected abstract readonly selectors: {
    stars: string;
    fills: string;
  };

  /** Returns the CSS selector used to resolve this component within its container. */
  abstract override getComponentSelector(): string;

  /** All stars in DOM order. */
  get stars(): Locator {
    return this.locatorRoot.locator(this.selectors.stars);
  }

  /** Filled star layers, including fractional fills. */
  get fills(): Locator {
    return this.locatorRoot.locator(this.selectors.fills);
  }

  /** Asserts only the supplied ARIA minimum, maximum, current value and value-text attributes. */
  async expectAria(attrs: RatingAria): Promise<void> {
    const { min, max, now, valueText } = attrs;

    if (min !== undefined) {
      await expect(this.locatorRoot).toHaveAttribute('aria-valuemin', String(min));
    }
    if (max !== undefined) {
      await expect(this.locatorRoot).toHaveAttribute('aria-valuemax', String(max));
    }
    if (now !== undefined) {
      await expect(this.locatorRoot).toHaveAttribute('aria-valuenow', String(now));
    }
    if (valueText !== undefined) {
      await expect(this.locatorRoot).toHaveAttribute('aria-valuetext', valueText);
    }
  }

  /** Clicks a star by one-based index (1 is the first star). */
  async clickStar(index: number): Promise<void> {
    await this.stars.nth(index - 1).click();
  }

  /** Hovers a star by one-based index to preview its value without committing it. */
  async hoverStar(index: number): Promise<void> {
    await this.stars.nth(index - 1).hover();
  }

  /** Focuses the rating root for keyboard interaction. */
  async focus(): Promise<void> {
    await this.locatorRoot.focus();
  }

  /** Presses a rating navigation key on the page; focus the rating first. */
  async press(key: RatingKeyboardKey): Promise<void> {
    await this._page.keyboard.press(key);
  }
}

export class DfRatingLegacyPO extends RatingPO {
  override getComponentSelector(): string {
    return 'ngb-rating';
  }

  protected readonly selectors = {
    stars: '.df-rating-decimal',
    fills: '.df-rating-decimal-half'
  };
}

/**
 * Page object for interactive and read-only DF ratings.
 * Star interaction indices are one-based, unlike the component index passed to the constructor.
 * @see https://design-factory.amadeus.net/components/rating
 */
export class DfRatingPO extends RatingPO {
  /** @inheritDoc */
  override getComponentSelector(): string {
    return '.df-rating';
  }

  protected override selectors = {
    stars: '.df-rating-star',
    fills: '.df-rating-star-icon-filled'
  };
}
