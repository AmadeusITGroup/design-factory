import { Locator } from '@playwright/test';
import { BasePO } from './base.po';

/** Shared locators and behavior for Slider page objects. */
export abstract class SliderPO extends BasePO {
  protected abstract readonly selectors: {
    handles: string;
    progress: string;
    minLabel: string;
    maxLabel: string;
    valueLabels: string;
    clickableArea: string;
    ticks: string;
    tickLabels: string;
  };

  /** Returns the CSS selector used to resolve this component within its container. */
  abstract override getComponentSelector(): string;

  /** All slider handles, including multiple handles in a range slider. */
  get handles(): Locator {
    return this.locatorRoot.locator(this.selectors.handles);
  }

  /** Filled track segment representing the selected value or range. */
  get progress(): Locator {
    return this.locatorRoot.locator(this.selectors.progress);
  }

  /** Minimum-bound label, when enabled. */
  get minLabel(): Locator {
    return this.locatorRoot.locator(this.selectors.minLabel);
  }

  /** Maximum-bound label, when enabled. */
  get maxLabel(): Locator {
    return this.locatorRoot.locator(this.selectors.maxLabel);
  }

  /** Current-value labels associated with handles, when enabled. */
  get valueLabels(): Locator {
    return this.locatorRoot.locator(this.selectors.valueLabels);
  }

  /** Track area used for pointer interaction, in either orientation. */
  get clickableArea(): Locator {
    return this.locatorRoot.locator(this.selectors.clickableArea);
  }

  /** Tick marks, when enabled. */
  get ticks(): Locator {
    return this.locatorRoot.locator(this.selectors.ticks);
  }

  /** Text labels for ticks, when enabled. */
  get tickLabels(): Locator {
    return this.locatorRoot.locator(this.selectors.tickLabels);
  }
}

export class DfSliderLegacyPO extends SliderPO {
  override getComponentSelector(): string {
    return '[auSlider]';
  }

  protected readonly selectors = {
    handles: '.au-slider-handle',
    progress: '.au-slider-progress',
    minLabel: '.au-slider-label-min',
    maxLabel: '.au-slider-label-max',
    valueLabels: '.au-slider-label-now',
    clickableArea: '.au-slider-clickable-area, .au-slider-clickable-area-vertical',
    ticks: '.au-slider-tick',
    tickLabels: '.au-slider-tick-label'
  };
}

/**
 * Page object for DF single-value and range sliders, horizontal or vertical.
 * @see https://design-factory.amadeus.net/components/slider
 */
export class DfSliderPO extends SliderPO {
  /** @inheritDoc */
  override getComponentSelector(): string {
    return '.df-slider';
  }

  protected override readonly selectors = {
    handles: '.df-slider-handle',
    progress: '.df-slider-progress',
    minLabel: '.df-slider-label-min',
    maxLabel: '.df-slider-label-max',
    valueLabels: '.df-slider-label-now',
    clickableArea: '.df-slider-clickable-area, .df-slider-clickable-area-vertical',
    ticks: '.df-slider-tick',
    tickLabels: '.df-slider-tick-label'
  };
}
