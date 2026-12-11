import { Locator } from '@playwright/test';
import { FloatingPO } from './floating.po';

/** Shared locators and behavior for Tooltip page objects. */
export abstract class TooltipPO extends FloatingPO {
  /** Returns the CSS selector used to resolve this component within its container. */
  abstract override getComponentSelector(): string;

  /** Rendered tooltip window, equivalent to {@link locatorRoot}. */
  get tooltip(): Locator {
    return this.locatorRoot;
  }
}

export class DfTooltipLegacyPO extends TooltipPO {
  override getComponentSelector(): string {
    return '.tooltip';
  }
}

/**
 * Page object for the rendered DF tooltip window, not its trigger.
 * Scope to the window's rendered ancestor when it is portaled outside the trigger's container.
 * @see https://design-factory.amadeus.net/components/tooltip
 */
export class DfTooltipPO extends TooltipPO {
  /** @inheritDoc */
  override getComponentSelector(): string {
    return '.df-tooltip-window';
  }
}
