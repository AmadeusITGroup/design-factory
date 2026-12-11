import { expect, type Locator } from '@playwright/test';
import { BasePO } from './base.po';

/** Shared local-tab navigation, panel lookup and selection assertions. */
export abstract class TabSetPO extends BasePO {
  /** Returns the CSS selector for the tabset root. */
  abstract override getComponentSelector(): string;

  /** Tab strip containing the tab triggers. */
  abstract get tablist(): Locator;

  /** Tab currently marked selected. */
  get selectedTab(): Locator {
    return this.tablist.getByRole('tab', { selected: true });
  }

  /** Locates a tab by its exact accessible name, including disabled tabs. */
  tab(name: string): Locator {
    return this.tablist.getByRole('tab', { name, exact: true });
  }

  /**
   * Resolves a tab's panel through `aria-controls`, including separately rendered outlets.
   * The panel may be absent until lazy content is created.
   * @param name - Exact accessible name of an existing tab.
   */
  async panel(name: string): Promise<Locator> {
    const id = await this.tab(name).getAttribute('aria-controls');
    return this._page.locator(`[id=${JSON.stringify(id)}]`);
  }

  /** Clicks the named tab without waiting for guards or panel transitions. */
  async select(name: string): Promise<void> {
    await this.tab(name).click();
  }

  /** Waits for the named tab to be selected and its associated panel to be visible. */
  async expectSelected(name: string): Promise<void> {
    await expect(this.selectedTab).toHaveAccessibleName(name);
    const panel = await this.panel(name);
    await expect(panel).toBeVisible();
  }
}

export class DfTabSetLegacyPO extends TabSetPO {
  override getComponentSelector(): string {
    return '[ngbNav]';
  }

  override get tablist(): Locator {
    return this.locatorRoot;
  }
}

/**
 * Page object for local-content DF tabsets, including separately placed panel outlets.
 * Panels are resolved by ARIA association rather than DOM ancestry.
 * @see https://design-factory.amadeus.net/components/tabset
 */
export class DfTabSetPO extends TabSetPO {
  /** @inheritDoc */
  override getComponentSelector(): string {
    return 'df-tabset';
  }

  /** Tab strip within the local-content tabset. */
  override get tablist(): Locator {
    return this.locatorRoot.getByRole('tablist');
  }
}
