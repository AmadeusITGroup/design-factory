import { expect, type Locator } from '@playwright/test';
import { BasePO } from './base.po';

/**
 * Page object for routed DF tab navigation; the router owns selection.
 * @see https://design-factory.amadeus.net/components/tabset
 */
export class DfTabSetNavPO extends BasePO {
  /** @inheritDoc */
  override getComponentSelector(): string {
    return 'df-tabset-nav';
  }

  /** Direct child tab strip, excluding tab lists in routed content. */
  get navigation(): Locator {
    return this.locatorRoot.locator(':scope > [role="tablist"]');
  }

  /** Routed tab link currently marked selected; may be absent when no route matches. */
  get currentLink(): Locator {
    return this.navigation.getByRole('tab', { selected: true });
  }

  /** Locates a routed tab by its exact accessible name, including disabled links. */
  link(name: string): Locator {
    return this.navigation.getByRole('tab', { name, exact: true });
  }

  /** Clicks a routed tab by its exact accessible name; does not wait for route guards or rendered content. */
  async navigate(name: string): Promise<void> {
    await this.link(name).click();
  }

  /** Waits for the current routed tab's accessible name to match; does not assert panel content. */
  async expectCurrent(name: string): Promise<void> {
    await expect(this.currentLink).toHaveAccessibleName(name);
  }
}
