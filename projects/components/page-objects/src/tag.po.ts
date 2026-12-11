import type { Locator } from '@playwright/test';
import { BasePO } from './base.po';

/** Shared locators and behavior for Tag page objects. */
export abstract class TagPO extends BasePO {
  protected abstract readonly selectors: {
    closeButton: string;
    content: string;
  };

  /** Returns the CSS selector used to resolve this component within its container. */
  abstract override getComponentSelector(): string;

  /** Pointer close control; keyboard removal of a DF tag is handled by its focusable host. */
  get closeButton(): Locator {
    return this.locatorRoot.locator(this.selectors.closeButton);
  }

  /** Label content, passive in DF tags but interactive in legacy tags. */
  get content(): Locator {
    return this.locatorRoot.locator(this.selectors.content);
  }
}

/** Shared locators and behavior for TagButton page objects. */
export abstract class TagButtonPO extends BasePO {
  protected abstract readonly selectors: {
    interactiveContent: string;
  };

  /** @inheritDoc */
  override getComponentSelector(): string {
    return '.df-tag-button';
  }

  /** Primary action's label span within the focusable tag-button host. */
  get interactiveContent(): Locator {
    return this.locatorRoot.locator(this.selectors.interactiveContent);
  }
}

export class DfTagLegacyPO extends TagPO {
  override getComponentSelector(): string {
    return '.badge';
  }

  // In legacy DF, the tag label is a span[role="button"] (interactive),
  // while in modern df-tag it is passive (.df-tag-label). They share TagPO.content
  // to maintain a consistent page object interface between legacy and modern tags.
  protected readonly selectors = {
    closeButton: 'button',
    content: 'span[role="button"]'
  };
}

/**
 * Page object for `df-tag`: a passive label with a pointer-only close control.
 * Focus {@link locatorRoot} and press Delete or Backspace to request keyboard removal.
 * The parent handles `closeRequested`; requesting removal does not itself remove the tag.
 * @see https://design-factory.amadeus.net/components/tag
 */
export class DfTagPO extends TagPO {
  /** @inheritDoc */
  override getComponentSelector(): string {
    return '.df-tag';
  }

  protected override readonly selectors = {
    closeButton: '.df-tag-close',
    content: '.df-tag-label'
  };
}

/**
 * Page object for `df-tag-button`: a focusable host with a primary action span.
 * The host handles click, Enter and Space activation; the content locator is not a separate focus target.
 * @see https://design-factory.amadeus.net/components/tag
 */
export class DfTagButtonPO extends TagButtonPO {
  protected readonly selectors = {
    interactiveContent: '.df-tag-action'
  };
}
