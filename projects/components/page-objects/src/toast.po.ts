import type { Locator } from '@playwright/test';
import { BasePO } from './base.po';

/** Shared locators for optional toast dismissal and action controls. */
export abstract class ToastPO extends BasePO {
  protected abstract readonly selectors: {
    closeButton: string;
    actionButton: string;
  };

  /** Returns the CSS selector for the toast root. */
  abstract override getComponentSelector(): string;

  /** Dismiss control, when configured; the legacy implementation targets its close icon. */
  get closeButton(): Locator {
    return this.locatorRoot.locator(this.selectors.closeButton);
  }

  /** Projected toast actions; clicking an action does not automatically close the toast. */
  get actionButton(): Locator {
    return this.locatorRoot.locator(this.selectors.actionButton);
  }
}

export class DfToastLegacyPO extends ToastPO {
  protected readonly selectors = {
    closeButton: '.fa-xmark',
    actionButton: '.df-toast-action'
  };

  override getComponentSelector(): string {
    return 'ngb-toast';
  }
}

/**
 * Page object for DF toasts, including optional close and action controls.
 * Closing hides the toast; the parent is responsible for removing it from the DOM.
 * @see https://design-factory.amadeus.net/components/toast
 */
export class DfToastPO extends ToastPO {
  protected readonly selectors = {
    closeButton: '.df-toast-close-button',
    actionButton: '.df-toast-action'
  };

  /** @inheritDoc */
  override getComponentSelector(): string {
    return '.df-toast';
  }
}
