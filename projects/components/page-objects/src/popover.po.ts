import { Locator } from '@playwright/test';
import { FloatingPO } from './floating.po';

/** Shared locators and behavior for Popover page objects. */
export abstract class PopoverPO extends FloatingPO {
  /** Returns the CSS selector used to resolve this component within its container. */
  abstract override getComponentSelector(): string;

  /** Rendered popover window, equivalent to {@link locatorRoot}. */
  get popover(): Locator {
    return this.locatorRoot;
  }
}

export class DfPopoverLegacyPO extends PopoverPO {
  override getComponentSelector(): string {
    return 'ngb-popover-window';
  }
}

/**
 * Page object for the rendered DF popover window, not its trigger or declaring host.
 * Scope to the actual rendered ancestor when the popover is portaled into the body or an open modal.
 * @see https://design-factory.amadeus.net/components/popover
 */
export class DfPopoverPO extends PopoverPO {
  /** @inheritDoc */
  override getComponentSelector(): string {
    return 'df-popover-window';
  }
}
