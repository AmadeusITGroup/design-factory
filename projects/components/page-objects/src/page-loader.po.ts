import type { Locator } from '@playwright/test';
import { BasePO } from './base.po';

/** Shared locators for legacy and next-generation page loaders. */
export abstract class PageLoaderPO extends BasePO {
  /** The visible loading indicator. */
  abstract get indicator(): Locator;
}

/** Page object for the legacy progress indicator mounted directly on the document body. */
export class DfPageLoaderLegacyPO extends PageLoaderPO {
  override getComponentSelector(): string {
    return 'body > df-progressindicator-container';
  }

  get indicator(): Locator {
    return this.visualRoot.getByRole('status');
  }

  /** The spinner wrapper, including the indicator. */
  get visualRoot(): Locator {
    return this.locatorRoot.locator('df-default-spinner');
  }

  /** The separate backdrop element rendered by the legacy loader. */
  get backdrop(): Locator {
    return this._page.locator('body > df-progressindicator-backdrop');
  }
}

/** Page object for the next-generation page loader, a modal dialog with a native backdrop. */
export class DfPageLoaderPO extends PageLoaderPO {
  override getComponentSelector(): string {
    return 'dialog.df-page-loader';
  }

  get indicator(): Locator {
    return this.locatorRoot.locator('df-loader');
  }
}
