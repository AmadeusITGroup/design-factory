import { inspect } from 'node:util';
import { type ConsoleMessage, type Locator, expect, test as base } from '@playwright/test';
import { analyzeAxe, expectNoAxeFindings, type AxeOptions } from './axe';
import { Snapshotter } from './snapshotter';
import { StateController, type State, type StateOptions } from './state';
import { createSetView, type ViewContext, type ViewOptions } from './view';

export type PlaywrightFixtures = {
  snapshot: Snapshotter;
  uiState: StateController;
  axe: (options?: AxeOptions) => Promise<void>;
  /** Runs axe once per state applied on `target`, collecting findings without stopping subsequent checks. */
  axeForStates: (target: Locator, states: State[], options?: AxeOptions & StateOptions) => Promise<void>;
  blurActiveElement: () => Promise<void>;
  expectFocusVisible: (target: Locator, visible: boolean) => Promise<void>;
  setView: (options: ViewOptions) => Promise<void>;
  viewContext: ViewContext;
};

async function consoleListener(msg: ConsoleMessage) {
  if (msg.type() === 'error') {
    const output = ['Unexpected console error:'];
    for (const arg of msg.args()) {
      const consoleMsg = inspect(await arg.jsonValue());
      output.push(consoleMsg);
    }
    if (output.length > 1) {
      throw new Error(output.join('\n'));
    }
  }
}

export const test = base.extend<PlaywrightFixtures>({
  // eslint-disable-next-line no-empty-pattern -- avoid fixture dependency cycle
  viewContext: async ({}, use) => {
    await use({ media: 'lg', rtl: false, theme: 'light' });
  },
  setView: async ({ page, viewContext }, use) => {
    await use(createSetView(page, viewContext));
  },
  page: async ({ page, viewContext }, use) => {
    const setDefaultView = createSetView(page, viewContext);

    // Error handling
    page.on('console', consoleListener);
    page.on('pageerror', (error) => {
      throw error;
    });

    await setDefaultView({});

    await use(page);
  },
  axe: async ({ page }, use) => {
    await use(async ({ selector = 'body', exclude, ignoreIncomplete = [] } = {}) => {
      expectNoAxeFindings(await analyzeAxe(page, selector, exclude), { ignoreIncomplete });
    });
  },
  axeForStates: async ({ page, uiState, viewContext }, use) => {
    await use(async (target, states, { selector = 'body', exclude, ignoreIncomplete = [], ...stateOptions } = {}) => {
      await uiState.forEachState(
        target,
        states,
        async (state) => {
          await test.step(`axe in state "${state}"`, async () => {
            expectNoAxeFindings(await analyzeAxe(page, selector, exclude), {
              ignoreIncomplete,
              message: `axe in state "${state}" (${viewContext.theme}, ${selector})`,
              soft: true
            });
          });
        },
        stateOptions
      );
    });
  },
  blurActiveElement: async ({ page }, use) => {
    await use(async () => {
      await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur?.());
    });
  },
  // eslint-disable-next-line no-empty-pattern -- fixture does not depend on another fixture
  expectFocusVisible: async ({}, use) => {
    await use(async (target, visible) => {
      await expect.poll(() => target.evaluate((element) => element.matches(':focus-visible'))).toBe(visible);
    });
  },
  uiState: async ({ page }, use) => {
    await use(new StateController(page));
  },
  snapshot: async ({ page, uiState, viewContext }, use, testInfo) => {
    await use(new Snapshotter(page, testInfo, uiState, viewContext));
  }
});
