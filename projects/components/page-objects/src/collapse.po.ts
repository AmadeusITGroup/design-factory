import type { Locator } from '@playwright/test';
import { BasePO } from './base.po';

/** Shared collapse contract: a toggle button controlling a panel through `aria-controls`. */
export abstract class CollapsePO extends BasePO {
  /** Returns the CSS selector for the collapse toggle button. */
  abstract override getComponentSelector(): string;

  /** Button toggling the collapsible panel. */
  get toggle(): Locator {
    return this.locatorRoot;
  }

  /** Panel referenced by the toggle's `aria-controls` attribute. */
  async panel(): Promise<Locator> {
    const id = await this.toggle.getAttribute('aria-controls');
    if (!id) {
      throw new Error('Collapse toggle has no aria-controls attribute');
    }
    return this._page.locator(`[id="${id}"]`);
  }
}

export class DfCollapseLegacyPO extends CollapsePO {
  override getComponentSelector(): string {
    return 'button.df-collapse';
  }
}
