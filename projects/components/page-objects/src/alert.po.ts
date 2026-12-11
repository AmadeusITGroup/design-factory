import { Locator } from '@playwright/test';
import { BasePO } from './base.po';

/** Shared locators and behavior for Alert page objects. */
export abstract class AlertPO extends BasePO {
  protected abstract readonly selectors: {
    closeButton: string;
    collapseButton: string;
    collapsedContent: string;
    icon: string;
  };

  /** Returns the CSS selector used to resolve this component within its container. */
  abstract override getComponentSelector(): string;

  /** Dismiss control, present only on dismissible alerts. */
  get closeButton(): Locator {
    return this.locatorRoot.locator(this.selectors.closeButton);
  }

  /** Details expand/collapse control, present only on expandable alerts. */
  get collapseButton(): Locator {
    return this.locatorRoot.locator(this.selectors.collapseButton);
  }

  /** Details region, whether expanded, collapsed or hidden. */
  get collapsedContent(): Locator {
    return this.locatorRoot.locator(this.selectors.collapsedContent);
  }

  /** Decorative alert icon. */
  get icon(): Locator {
    return this.locatorRoot.locator(this.selectors.icon);
  }

  /** Clicks the dismiss control; the parent remains responsible for removing the alert. */
  async close(): Promise<void> {
    await this.closeButton.click();
  }

  /** Focuses and activates the dismiss control with Enter or Space. */
  async closeWithKeyboard(key: 'Enter' | 'Space'): Promise<void> {
    await this.closeButton.focus();
    await this._page.keyboard.press(key);
  }

  /** Clicks the control to expand or collapse the details. */
  async toggleCollapse(): Promise<void> {
    await this.collapseButton.click();
  }

  /** Focuses and activates the details control with Enter or Space. */
  async toggleCollapseWithKeyboard(key: 'Enter' | 'Space'): Promise<void> {
    await this.collapseButton.focus();
    await this._page.keyboard.press(key);
  }
}

export class DfAlertLegacyPO extends AlertPO {
  override getComponentSelector(): string {
    return 'ngb-alert';
  }

  protected readonly selectors = {
    closeButton: '.btn-close',
    collapseButton: '[aria-expanded]',
    collapsedContent: '.df-alert-collapsed-text',
    icon: '.df-insert-icon'
  };
}

/**
 * Page object for DF alerts, including dismissible and expandable variants.
 * @see https://design-factory.amadeus.net/components/alert
 */
export class DfAlertPO extends AlertPO {
  /** @inheritDoc */
  override getComponentSelector(): string {
    return '.df-alert';
  }

  protected override selectors = {
    closeButton: '.df-alert-close-button',
    collapseButton: '.df-alert-collapse-button',
    collapsedContent: '.df-alert-details',
    icon: '.df-alert-icon'
  };
}
