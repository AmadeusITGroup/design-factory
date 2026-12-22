import type { CDPSession } from '@playwright/test';
import { expect, Locator, Page, TestInfo } from '@playwright/test';
import path from 'node:path';
import { State, StateController, stateSuffix } from './state';
import type { ViewContext } from './view';

// Dynamic maxDiffPixels: max(MIN_ALLOWED_DIFF_PIXELS, (w + h) / 10).
// Scales with perimeter (not area), so large screenshots stay tight.
const MIN_ALLOWED_DIFF_PIXELS = 10;
const PERIMETER_TOLERANCE_RATIO = 0.015;

async function getBoundingBox(target: Locator) {
  const targets = await target.all();
  if (targets.length <= 1) {
    return target.boundingBox();
  }
  const boxes = (await Promise.all(targets.map((element) => element.boundingBox()))).filter((box) => box !== null);
  if (!boxes.length) {
    return null;
  }
  const x = Math.min(...boxes.map((box) => box.x));
  const y = Math.min(...boxes.map((box) => box.y));
  return {
    x,
    y,
    width: Math.max(...boxes.map((box) => box.x + box.width)) - x,
    height: Math.max(...boxes.map((box) => box.y + box.height)) - y
  };
}

async function computeMaxDiffPixels(target: Locator, maxDiffPixelRatio?: number, maxDiffPixels?: number) {
  if (maxDiffPixels === undefined && maxDiffPixelRatio === undefined) {
    const box = await getBoundingBox(target);
    if (box && box.width > 0 && box.height > 0) {
      const perimeter = 2 * (box.width + box.height);
      return Math.max(MIN_ALLOWED_DIFF_PIXELS, Math.ceil(perimeter * PERIMETER_TOLERANCE_RATIO));
    }
  }
  return maxDiffPixels;
}

type A11yOptions = {
  suffix?: string;
};

export type SnapshotOptions = {
  suffix?: string;
  target?: Locator;
  threshold?: number;
  maxDiffPixelRatio?: number;
  maxDiffPixels?: number;
  padding?: number;
  /**
   * Crops a page screenshot to the target bounds plus optional padding without moving the target in the DOM.
   * A target matching multiple elements captures their combined bounds, such as a trigger and its portaled popup.
   * Use this for top-layer elements, such as native dialogs, that cannot be safely wrapped for padding.
   * Cannot be combined with fullViewport or top-level padding; use crop.padding instead.
   */
  crop?: {
    target: Locator;
    padding?: number;
  };
  /**
   * When true, screenshots the full viewport instead of the body element's layout bounding box.
   * Required for overlays with position:fixed elements (e.g. drawer overlay, backdrop) that extend
   * beyond the document's in-flow content area.
   */
  fullViewport?: boolean;
  /**
   * Custom function to focus the target element and trigger :focus-visible styles.
   * If not provided, the default Shift+Tab → Tab cycling is used.
   */
  focusTarget?: (target: Locator) => Promise<void>;
  /**
   * When set, overrides the theme segment in the generated screenshot filename.
   * Use when the page renders identically to a different theme's screenshot
   * (e.g. mirror=true in light theme renders the same as mirror=false in dark theme).
   */
  snapshotTheme?: string;
};

const visitedAttr = 'data-df-force-visited';

async function resolveNodeIds(client: CDPSession, target: Locator): Promise<number[]> {
  await target.evaluateAll((elements, a) => elements.forEach((el) => el.setAttribute(a, '')), visitedAttr);

  try {
    await client.send('DOM.enable');
    await client.send('CSS.enable');

    const { root } = await client.send('DOM.getDocument', { depth: -1, pierce: true });
    const { nodeIds } = await client.send('DOM.querySelectorAll', {
      nodeId: root.nodeId,
      selector: `[${visitedAttr}]`
    });

    return nodeIds;
  } finally {
    await target.evaluateAll((elements, a) => elements.forEach((el) => el.removeAttribute(a)), visitedAttr);
  }
}

export class Snapshotter {
  private readonly testFileName: string;

  constructor(
    private readonly page: Page,
    private readonly testInfo: TestInfo,
    private readonly uiState: StateController,
    private readonly viewContext: ViewContext
  ) {
    this.testFileName = path.basename(this.testInfo.file, path.extname(this.testInfo.file)).replace(/\.spec$/, '');
  }

  async expectA11y(target?: Locator | { locatorRoot: Locator }, options: A11yOptions = {}): Promise<void> {
    const locator = target ? ('locatorRoot' in target ? target.locatorRoot : target) : this.page.locator('body');
    const name = this.a11yFileName(options.suffix);
    await expect(locator).toMatchAriaSnapshot({ name });
  }

  async expect(options: SnapshotOptions = {}): Promise<void> {
    const name = this.screenshotFileName(options.suffix, options.snapshotTheme);
    const padding = options.padding ?? 0;
    if (options.crop && options.fullViewport) {
      throw new Error('crop and fullViewport cannot be combined');
    }
    if (options.crop && padding > 0) {
      throw new Error('Use crop.padding instead of top-level padding when cropping a screenshot');
    }
    if (options.crop) {
      // Playwright waits for fonts after starting the screenshot, but crop bounds are measured before that.
      await this.page.evaluate(async () => {
        await document.fonts.ready;
      });
    }
    const crop = options.crop ? await this.getCrop(options.crop.target, options.crop.padding ?? 0) : undefined;

    // Use a page-level screenshot to capture the full viewport, including position:fixed overlays
    // (e.g. drawer overlay, backdrop) that are outside the body's in-flow layout bounding box.
    const diffTarget =
      options.fullViewport || crop
        ? this.page
        : padding > 0
          ? this.page.locator('#snapshot-padding')
          : (options.target ?? this.page.locator('body'));

    const sizeSource = options.fullViewport
      ? this.page.locator('html')
      : (options.crop?.target ?? options.target ?? this.page.locator('body'));

    const maxDiffPixels = await computeMaxDiffPixels(sizeSource, options.maxDiffPixelRatio, options.maxDiffPixels);

    const screenshotOptions = {
      omitBackground: true,
      ...(crop ? { clip: crop } : {}),
      ...(options.threshold !== undefined ? { threshold: options.threshold } : {}),
      ...(options.maxDiffPixelRatio !== undefined ? { maxDiffPixelRatio: options.maxDiffPixelRatio } : {}),
      ...(maxDiffPixels !== undefined ? { maxDiffPixels } : {})
    };

    const target = options.target ?? this.page.locator('body');
    const unwrap =
      !options.fullViewport && !crop && padding > 0 ? await this.wrapWithPadding(target, padding) : undefined;
    await expect.soft(diffTarget).toHaveScreenshot(name, screenshotOptions);
    await unwrap?.();
  }

  private async getCrop(target: Locator, padding: number) {
    const box = await getBoundingBox(target);
    const viewport = this.page.viewportSize();
    if (!box || !viewport) {
      throw new Error('Cannot crop a screenshot without visible target bounds and a viewport');
    }

    const x = Math.max(0, Math.floor(box.x - padding));
    const y = Math.max(0, Math.floor(box.y - padding));
    const right = Math.min(viewport.width, Math.ceil(box.x + box.width + padding));
    const bottom = Math.min(viewport.height, Math.ceil(box.y + box.height + padding));

    return { x, y, width: right - x, height: bottom - y };
  }

  async expectForStates(target: Locator, states: State[], options: SnapshotOptions = {}): Promise<void> {
    const snapshotTarget = options.target ?? this.page.locator('body');
    const padding = options.padding ?? 0;
    if (options.crop && options.fullViewport) {
      throw new Error('crop and fullViewport cannot be combined');
    }
    if (options.crop && padding > 0) {
      throw new Error('Use crop.padding instead of top-level padding when cropping a screenshot');
    }
    const screenshotOptions = {
      ...(options.crop ? { crop: options.crop } : {}),
      ...(options.fullViewport ? { fullViewport: true } : {}),
      ...(options.threshold !== undefined ? { threshold: options.threshold } : {}),
      ...(options.maxDiffPixelRatio !== undefined ? { maxDiffPixelRatio: options.maxDiffPixelRatio } : {}),
      ...(options.maxDiffPixels !== undefined ? { maxDiffPixels: options.maxDiffPixels } : {})
    };

    // Wrap once before the loop to avoid moving the element in the DOM between states, which would break focus.
    const unwrap =
      !options.crop && !options.fullViewport && padding > 0
        ? await this.wrapWithPadding(snapshotTarget, padding)
        : undefined;
    const effectiveTarget = padding > 0 ? this.page.locator('#snapshot-padding') : snapshotTarget;

    try {
      await this.uiState.forEachState(
        target,
        states,
        async (state) => {
          const stateName = options.suffix ? `${options.suffix}-${stateSuffix(state)}` : stateSuffix(state);
          await this.expect({
            suffix: stateName,
            target: effectiveTarget,
            snapshotTheme: options.snapshotTheme,
            ...screenshotOptions
          });
        },
        { focusTarget: options.focusTarget }
      );
    } finally {
      await unwrap?.();
    }
  }

  /** Forces CSS `:visited` on elements matched by the locator via CDP for the duration of the callback. */
  async withVisitedState(target: Locator, callback: () => Promise<void>): Promise<void> {
    const client = await this.page.context().newCDPSession(this.page);
    const nodeIds = await resolveNodeIds(client, target);

    try {
      for (const nodeId of nodeIds) {
        await client.send('CSS.forcePseudoState', { nodeId, forcedPseudoClasses: ['visited'] });
      }

      await callback();
    } finally {
      for (const nodeId of nodeIds) {
        await client.send('CSS.forcePseudoState', { nodeId, forcedPseudoClasses: [] });
      }

      await client.detach();
    }
  }

  private async wrapWithPadding(target: Locator, padding: number): Promise<() => Promise<void>> {
    const viewport = this.page.viewportSize()!;
    await this.page.setViewportSize({ width: viewport.width + padding * 2, height: viewport.height + padding * 2 });
    await target.evaluate((node, pad) => {
      const wrapper = document.createElement('div');
      wrapper.id = 'snapshot-padding';
      wrapper.style.padding = `${pad}px`;
      node.parentNode!.insertBefore(wrapper, node);
      wrapper.appendChild(node);
    }, padding);

    return async () => {
      // Unwrap and restore original viewport size
      await target.evaluate((node) => {
        const wrapper = node.parentElement!;
        wrapper.replaceWith(node);
      });
      await this.page.setViewportSize(viewport);
    };
  }

  private screenshotFileName(suffix?: string, snapshotTheme?: string): string {
    const { media, theme, rtl } = this.viewContext;
    const testFileName = this.testFileName.replaceAll('.', '-');
    const baseName = [testFileName, media, snapshotTheme ?? theme, rtl ? 'rtl' : ''].filter((s) => s !== '').join('-');
    return suffix ? `${baseName}-${suffix}.png` : `${baseName}.png`;
  }

  private a11yFileName(suffix?: string): string {
    const baseName = this.testFileName.replaceAll('.', '-');
    const fileName = suffix ? `${baseName}-${suffix}` : baseName;
    return `${fileName}.aria.yml`;
  }
}
