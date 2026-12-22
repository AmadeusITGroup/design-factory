import AxeBuilder from '@axe-core/playwright';
import { expect, type Page } from '@playwright/test';

export type AxeOptions = {
  selector?: string;
  /** Selector of elements excluded from the analysis. */
  exclude?: string;
  /** Reviewed incomplete rule IDs. Violations are never ignored. */
  ignoreIncomplete?: string[];
};

export async function analyzeAxe(page: Page, selector = 'body', exclude?: string) {
  const builder = new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22a', 'wcag22aa'])
    .include(selector);
  if (exclude) {
    builder.exclude(exclude);
  }
  return builder.analyze();
}

export type AxeFindingsOptions = {
  ignoreIncomplete?: string[];
  message?: string;
  /** Records the failure and lets the test continue instead of stopping it. */
  soft?: boolean;
};

export function expectNoAxeFindings(
  results: Awaited<ReturnType<typeof analyzeAxe>>,
  { ignoreIncomplete = [], message, soft = false }: AxeFindingsOptions = {}
) {
  (soft ? expect.soft : expect)(
    {
      violations: results.violations,
      incomplete: results.incomplete.filter(({ id }) => !ignoreIncomplete.includes(id))
    },
    message
  ).toEqual({
    violations: [],
    incomplete: []
  });
}
