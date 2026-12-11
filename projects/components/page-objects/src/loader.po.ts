import type { Locator } from '@playwright/test';
import { BasePO } from './base.po';

/** Shared locators for legacy and next-generation standalone loaders. */
export abstract class LoaderPO extends BasePO {
  /** The visible loading indicator. */
  abstract get indicator(): Locator;
}

/** Page object for the legacy spinner. */
export class DfLoaderLegacyPO extends LoaderPO {
  override getComponentSelector(): string {
    return '.spinner-border';
  }

  get indicator(): Locator {
    return this.locatorRoot;
  }
}

/** Page object for the next-generation `df-loader` component. */
export class DfLoaderPO extends LoaderPO {
  override getComponentSelector(): string {
    return 'df-loader';
  }

  get indicator(): Locator {
    return this.locatorRoot;
  }

  /** The wrapper for the projected loader label. */
  get label(): Locator {
    return this.locatorRoot.locator('.df-loader-label');
  }
}
