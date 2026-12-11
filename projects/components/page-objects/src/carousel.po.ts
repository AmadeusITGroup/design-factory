import type { Locator } from '@playwright/test';
import { BasePO } from './base.po';

/** Shared carousel contract: slides with previous/next arrows and indicator tabs. */
export abstract class CarouselPO extends BasePO {
  protected abstract readonly selectors: {
    previous: string;
    next: string;
    indicators: string;
    slides: string;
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
}

export class DfCarouselLegacyPO extends CarouselPO {
  protected readonly selectors = {
    previous: '.carousel-control-prev',
    next: '.carousel-control-next',
    indicators: '.carousel-indicators [role="tab"]',
    slides: '.carousel-item'
  };

  override getComponentSelector(): string {
    return 'ngb-carousel';
  }
}
