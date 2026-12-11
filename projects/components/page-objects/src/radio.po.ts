import { Locator } from '@playwright/test';
import { BasePO } from './base.po';

/** Shared locators and behavior for Radio page objects. */
export abstract class RadioPO extends BasePO {
  protected abstract readonly selectors: {
    radios: string;
    radioInput: string;
    radioLabel: string;
  };

  /** Returns the CSS selector used to resolve this component within its container. */
  abstract override getComponentSelector(): string;

  /** Native input used to check, focus or inspect the radio option. */
  get radioInput(): Locator {
    return this.locatorRoot.locator(this.selectors.radioInput);
  }

  /** Projected label content for the radio option. */
  get radioLabel(): Locator {
    return this.locatorRoot.locator(this.selectors.radioLabel);
  }
}

export class DfRadioLegacyPO extends RadioPO {
  protected readonly selectors = {
    radios: '.form-check:has(input[type="radio"])',
    radioInput: 'input.form-check-input[type="radio"]',
    radioLabel: '.form-check-label'
  };

  override getComponentSelector(): string {
    return this.selectors.radios;
  }
}

/**
 * Page object for an individual DF radio option, not the containing `df-radio-group`.
 * Use the container or component index to select an option within a group.
 * @see https://design-factory.amadeus.net/components/radio
 */
export class DfRadioPO extends RadioPO {
  /** @inheritDoc */
  override getComponentSelector(): string {
    return 'df-radio';
  }

  protected override readonly selectors = {
    radios: 'df-radio',
    radioInput: '.df-radio-input',
    radioLabel: '.df-radio-content'
  };
}
