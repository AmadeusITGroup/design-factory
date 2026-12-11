import { BasePO } from './base.po';
import type { Locator } from '@playwright/test';

/** Shared locators for tree items, expand/collapse affordances and nested groups. */
export abstract class TreePO extends BasePO {
  protected abstract readonly selectors: {
    item: string;
    toggle: string;
    children: string;
  };

  /** Returns the CSS selector for the tree root. */
  abstract override getComponentSelector(): string;

  /** All treeitems at every nesting level. */
  get items(): Locator {
    return this.locatorRoot.locator(this.selectors.item);
  }

  /** Nested child groups, including any currently hidden groups retained in the DOM. */
  get children(): Locator {
    return this.locatorRoot.locator(this.selectors.children);
  }

  /** Expand/collapse icon elements for branches. */
  get toggles(): Locator {
    return this.locatorRoot.locator(this.selectors.toggle);
  }
}

/**
 * Page object for DF hierarchical trees.
 * Item and group locators include nested descendants, not only root-level entries.
 */
export class DfTreePO extends TreePO {
  /** @inheritDoc */
  override getComponentSelector(): string {
    return '.df-tree';
  }

  protected readonly selectors = {
    item: '[role="treeitem"]',
    toggle: '.df-tree-expand-icon',
    children: '[role="group"]'
  };
}

export class DfTreeLegacyPO extends TreePO {
  override getComponentSelector(): string {
    return this.selectors.rootComponent;
  }

  protected readonly selectors = {
    rootComponent: '[role="tree"]',
    item: '[role="treeitem"]',
    toggle: '.au-tree-expand-icon',
    itemContents: '.au-tree-item',
    children: '[role="group"]'
  };
}
