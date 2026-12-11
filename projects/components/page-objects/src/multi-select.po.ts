import type { Locator } from '@playwright/test';
import { SelectPO } from './select.po';

/** Page object for `df-multi-select`, including selected tags and their overflow disclosure. */
export class DfMultiSelectPO extends SelectPO {
  /** @inheritDoc */
  override getComponentSelector(): string {
    return 'df-multi-select';
  }

  /** Currently visible selected tags, in model order. */
  get tags(): Locator {
    return this.locatorRoot.locator('.df-multi-select-tag:visible');
  }

  /** Locates a visible selected tag by zero-based index. */
  tag(index = 0): Locator {
    return this.tags.nth(index);
  }

  /** Label within a visible selected tag, used to inspect text or trigger its overflow tooltip. */
  tagLabel(index = 0): Locator {
    return this.tag(index).locator('.df-multi-select-tag-label');
  }

  /** Pointer removal control within a visible selected tag. */
  tagCloseButton(index = 0): Locator {
    return this.tag(index).locator('.df-tag-close');
  }

  /** Visible overflow disclosure, labelled with a hidden-count summary or the configured collapse label. */
  get disclosure(): Locator {
    return this.locatorRoot.locator('.df-multi-select-overflow:visible');
  }
}
