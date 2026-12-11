import { Locator } from '@playwright/test';
import { BasePO } from './base.po';

/** Shared locators and behavior for Stepper page objects. */
export abstract class StepperPO extends BasePO {
  protected abstract readonly selectors: {
    steps: string;
  };

  /** Returns the component CSS selector. */
  override getComponentSelector(): string {
    return '[dfStepper]';
  }

  /** All step elements in DOM order. */
  get steps(): Locator {
    return this.locatorRoot.locator(this.selectors.steps);
  }
}

export class DfStepperLegacyPO extends StepperPO {
  protected readonly selectors = {
    steps: '.df-stepper-step'
  };
}

/**
 * Page object for the directive-based DF stepper; currently uses the same DOM contract as the legacy stepper.
 */
export class DfStepperPO extends StepperPO {
  protected readonly selectors = {
    steps: '.df-stepper-step'
  };
}
