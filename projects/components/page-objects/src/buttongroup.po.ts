import { Locator } from '@playwright/test';
import { BasePO } from './base.po';

/** Shared locators and behavior for ButtonGroup page objects. */
export abstract class ButtonGroupPO extends BasePO {
  protected abstract readonly selectors: {
    group: string;
    buttons: string;
    radio: string;
    checkbox: string;
  };

  /** Returns the component CSS selector. */
  override getComponentSelector(): string {
    return this.selectors.group;
  }

  /** All styled action controls within the group. */
  get buttons(): Locator {
    return this.locatorRoot.locator(this.selectors.buttons);
  }

  /** All native radio inputs within the group. */
  get radios(): Locator {
    return this.locatorRoot.locator(this.selectors.radio);
  }

  /** Locates an action by zero-based index. */
  getButton(index: number): Locator {
    return this.buttons.nth(index);
  }

  /** Locates a radio input by zero-based index. */
  getRadio(index: number): Locator {
    return this.radios.nth(index);
  }

  /** All native checkbox inputs within the group. */
  get checkboxes(): Locator {
    return this.locatorRoot.locator(this.selectors.checkbox);
  }

  /** Locates a checkbox input by zero-based index. */
  getCheckbox(index: number): Locator {
    return this.checkboxes.nth(index);
  }
}

export class DfButtonGroupLegacyPO extends ButtonGroupPO {
  protected readonly selectors = {
    group: '.btn-group, .btn-group-vertical',
    buttons: '.btn',
    radio: 'input[type="radio"]',
    checkbox: 'input[type="checkbox"]'
  };
}

/**
 * Page object for joined DF button, radio-button and checkbox-button groups.
 * Spaced choice groups use a different root class and are not matched by this page object.
 * @see https://design-factory.amadeus.net/components/buttongroup
 */
export class DfButtonGroupPO extends ButtonGroupPO {
  protected override selectors = {
    group: '.df-btn-group',
    buttons: '.df-btn',
    radio: 'input[type="radio"]',
    checkbox: 'input[type="checkbox"]'
  };
}
