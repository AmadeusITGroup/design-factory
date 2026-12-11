import { Locator } from '@playwright/test';
import { BasePO } from './base.po';

/** Shared locators and behavior for Accordion page objects. */
export abstract class AccordionPO extends BasePO {
  protected abstract readonly selectors: {
    item: string;
    body: string;
    header: string;
    buttons: string;
    selectableInput: string;
  };

  /** Returns the CSS selector used to resolve this component within its container. */
  abstract override getComponentSelector(): string;

  /** All accordion items, including collapsed items. */
  get item(): Locator {
    return this.locatorRoot.locator(this.selectors.item);
  }

  /** Currently rendered item bodies; collapsed bodies may be absent. */
  get body(): Locator {
    return this.item.locator(this.selectors.body);
  }

  /** Headers of all items. */
  get header(): Locator {
    return this.item.locator(this.selectors.header);
  }

  /** Expand/collapse controls within the item headers. */
  get buttons(): Locator {
    return this.header.locator(this.selectors.buttons);
  }

  /** Radio inputs within selectable item controls. */
  get selectableInputs(): Locator {
    return this.buttons.locator(this.selectors.selectableInput);
  }

  /** Locates a body by zero-based item index, even when preceding collapsed bodies are absent. */
  getNthBody(index: number): Locator {
    return this.item.nth(index).locator(this.selectors.body);
  }
}

export class DfAccordionLegacyPO extends AccordionPO {
  override getComponentSelector(): string {
    return '.accordion';
  }

  protected readonly selectors = {
    item: '.accordion-item',
    body: '.accordion-body',
    header: '.accordion-header',
    buttons: '.accordion-button',
    selectableInput: 'input[type="radio"]'
  };
}

/**
 * Page object for standard, selectable and interactive DF accordions.
 * @see https://design-factory.amadeus.net/components/accordion
 */
export class DfAccordionPO extends AccordionPO {
  /** @inheritDoc */
  override getComponentSelector(): string {
    return '.df-accordion';
  }

  protected override readonly selectors = {
    item: '.df-accordion-item',
    body: '.df-accordion-body',
    header: '.df-accordion-header',
    buttons: '.df-accordion-button',
    selectableInput: 'input[type="radio"]',
    interactiveItem: '.df-accordion-item:has(.df-accordion-toggle)',
    interactiveToggle: '.df-accordion-toggle'
  };

  /** Items containing an interactive-header expand/collapse toggle. */
  get interactiveItem(): Locator {
    return this.locatorRoot.locator(this.selectors.interactiveItem);
  }

  /** Currently rendered bodies of interactive items. */
  get interactiveBody(): Locator {
    return this.interactiveItem.locator(this.selectors.body);
  }

  /** Headers of interactive items, including their projected interactive content. */
  get interactiveHeader(): Locator {
    return this.interactiveItem.locator(this.selectors.header);
  }

  /** Expand/collapse toggles, excluding other interactive controls in the headers. */
  get interactiveToggle(): Locator {
    return this.interactiveHeader.locator(this.selectors.interactiveToggle);
  }

  /**
   * Locates an interactive item's body even when preceding collapsed bodies are absent.
   * @param index - Zero-based index among interactive items.
   */
  getNthInteractiveBody(index: number): Locator {
    return this.interactiveItem.nth(index).locator(this.selectors.body);
  }
}
