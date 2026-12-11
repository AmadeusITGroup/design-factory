import type { Locator } from '@playwright/test';
import { BasePO } from './base.po';

/** Shared progress semantics for legacy and next-generation progress bars. */
export abstract class ProgressBarPO extends BasePO {
  abstract get indicator(): Locator;
}

/** Page object for the legacy df-progressbar component. */
export class DfProgressBarLegacyPO extends ProgressBarPO {
  override getComponentSelector(): string {
    return 'df-progressbar';
  }

  get indicator(): Locator {
    return this.locatorRoot.getByRole('progressbar');
  }
}

/** Page object for the next-generation df-progress-bar component. */
export class DfProgressBarPO extends ProgressBarPO {
  override getComponentSelector(): string {
    return 'df-progress-bar';
  }

  get indicator(): Locator {
    return this.locatorRoot;
  }
}
