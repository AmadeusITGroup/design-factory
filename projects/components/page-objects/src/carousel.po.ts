import type { Locator } from '@playwright/test';
import { BasePO } from './base.po';

/** Shared carousel contract: slides with previous/next arrows and indicator tabs. */
export abstract class CarouselPO extends BasePO {
  protected abstract readonly selectors: {
    previous: string;
    next: string;
    indicators: string;
    slides: string;
    visibleSlides: string;
  };

  /** Returns the CSS selector used to resolve this component within its container. */
  abstract override getComponentSelector(): string;

  /** Button showing the previous slide. */
  get previous(): Locator {
    return this.locatorRoot.locator(this.selectors.previous);
  }

  /** Button showing the next slide. */
  get next(): Locator {
    return this.locatorRoot.locator(this.selectors.next);
  }

  /** Indicator buttons, one per slide, in DOM order. */
  get indicators(): Locator {
    return this.locatorRoot.locator(this.selectors.indicators);
  }

  /** All slides in DOM order. */
  get slides(): Locator {
    return this.locatorRoot.locator(this.selectors.slides);
  }

  /** Slides currently shown to the user. */
  get visibleSlides(): Locator {
    return this.locatorRoot.locator(this.selectors.visibleSlides);
  }
}

export class DfCarouselLegacyPO extends CarouselPO {
  protected readonly selectors = {
    previous: '.carousel-control-prev',
    next: '.carousel-control-next',
    indicators: '.carousel-indicators [role="tab"]',
    slides: '.carousel-item',
    visibleSlides: '.carousel-item.active'
  };

  override getComponentSelector(): string {
    return 'ngb-carousel';
  }
}

export class DfCarouselPO extends CarouselPO {
  protected readonly selectors = {
    previous: '.df-carousel-prev',
    next: '.df-carousel-next',
    indicators: '.df-carousel-indicator',
    slides: 'df-carousel-slide',
    visibleSlides: 'df-carousel-slide:not([inert])'
  };

  override getComponentSelector(): string {
    return 'df-carousel';
  }
}
