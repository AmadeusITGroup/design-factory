import type { Locator, Page } from '@playwright/test';

function isLocator(container: Page | Locator): container is Locator {
  return 'waitFor' in container;
}

/**
 * Scopes a page object to component roots within a page or locator.
 * Locators are resolved lazily; constructing a page object does not wait for rendering.
 */
export class BasePO {
  readonly #container: Page | Locator;
  readonly #index: number | null;
  #locatorRoot: Locator | undefined;

  protected _page: Page;

  /**
   * Creates a page object without querying the DOM.
   * @param container - Page or ancestor locator containing the component.
   * @param index - Zero-based component index, or `null` to match all roots.
   * Ignored when {@link getComponentSelector} returns an empty selector.
   */
  constructor(container: Page | Locator, index: number | null = null) {
    this.#container = container;
    this.#index = index;
    this._page = isLocator(container) ? container.page() : container;
  }

  /**
   * Component roots within the supplied container, optionally narrowed by index.
   * An empty component selector uses the container itself, or `html` for a page.
   */
  get locatorRoot(): Locator {
    let locatorRoot = this.#locatorRoot;
    if (!locatorRoot) {
      const componentSelector = this.getComponentSelector();
      let root = this.#container;

      if (componentSelector) {
        root = root.locator(componentSelector);
        if (this.#index !== null) {
          root = root.nth(this.#index);
        }
      }

      locatorRoot = isLocator(root) ? root : root.locator('html');
      this.#locatorRoot = locatorRoot;
    }
    return locatorRoot;
  }

  /** Returns the component's CSS selector; override in subclasses, or return empty to use the container. */
  getComponentSelector(): string {
    return '';
  }

  /**
   * Waits for a single root to be visible, not for animations or application initialization to finish.
   * Narrow the container or supply an index when multiple component roots match.
   */
  async waitLoaded(): Promise<void> {
    await this.locatorRoot.waitFor();
  }
}
