import { expect, Locator } from '@playwright/test';
import { BasePO } from './base.po';

/** Shared locators and behavior for Drawer page objects. */
export abstract class DrawerPO extends BasePO {
  protected abstract readonly selectors: {
    backdrop: string;
  };

  /** @inheritDoc */
  override getComponentSelector(): string {
    return '.df-drawer';
  }

  /** Rendered drawer surface, equivalent to {@link locatorRoot}. */
  get drawer(): Locator {
    return this.locatorRoot;
  }

  /** First drawer backdrop on the page; absent for inline drawers and not scoped to this drawer. */
  get backdrop(): Locator {
    return this._page.locator(this.selectors.backdrop).first();
  }

  /** Waits until the drawer is visible, expanded and no longer running its collapse transition. */
  async waitUntilOpen(): Promise<void> {
    await expect(this.drawer).toBeVisible();
    await expect(this.drawer).toHaveClass(/df-collapse-show/);
    await expect(this.drawer).not.toHaveClass(/df-collapse-collapsing/);
  }
}

/**
 * Page object for inline and overlay DF drawers.
 * Scope portaled drawers to a page or their actual rendered ancestor, not necessarily the declaring host.
 * @see https://design-factory.amadeus.net/components/drawer
 */
export class DfDrawerPO extends DrawerPO {
  protected readonly selectors = {
    backdrop: '.df-drawer-backdrop'
  };
}
