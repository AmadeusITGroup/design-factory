import { expect } from '@playwright/test';
import { globSync } from 'glob';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from '../test';

const pagesRoot = join(import.meta.dirname, '../../../portal-app/pages');
const pages = globSync('**/*.md', { cwd: pagesRoot, posix: true });
const demos = readFileSync(join(import.meta.dirname, '../../../portal-app/app/demos-routing.ts'), 'utf8');
if (pages.length === 0) {
  throw new Error('No portal pages were found');
}
const routes = [
  '/',
  ...pages.map((file) => `/${file.replace(/\.md$/, '')}`),
  ...[...demos.matchAll(/\bpath:\s*'([^']+)'/g)].map(([, path]) => `/demos/${path}`)
].sort();

// Only resources served from another origin than the portal count as remote media; first-party assets must load.
const isRemoteUrl = (resource: string, pageUrl: string) =>
  /^https?:/.test(resource) && new URL(resource).origin !== new URL(pageUrl).origin;

test.describe.configure({ mode: 'parallel' });

for (const route of routes) {
  test(`${route} hydrates without browser errors`, async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (message) => {
      if (message.type() === 'error') {
        // The SharePoint tutorial redirects to a login page that disallows iframe embedding.
        if (
          /^\/foundations\/design-tokens(?:\/overview)?$/.test(route) &&
          /^Refused to display 'https:\/\/login\.microsoftonline\.com\/' in a frame because it set 'X-Frame-Options' to 'deny'\.?$/.test(
            message.text()
          )
        ) {
          return;
        }
        // The A2UI media demos load remote audio, video and images, which the CI proxy answers with a 502.
        if (
          /^\/a2ui\/(?:audio-player|image|video)$/.test(route) &&
          /^Failed to load resource: the server responded with a status of 502/.test(message.text()) &&
          isRemoteUrl(message.location().url, page.url())
        ) {
          return;
        }
        errors.push(message.text());
      }
    });
    page.on('pageerror', (error) => errors.push(error.message));

    const response = await page.goto(route);
    expect(response?.ok(), `Navigation failed: ${route} (${response?.status() ?? 'no response'})`).toBe(true);
    expect(await response!.text(), 'The page must be server-rendered, not a CSR fallback').toMatch(/\sngh="/);

    // Angular removes hydration annotations after the application becomes stable.
    await expect(page.locator('[ngh]'), 'Hydration did not finish').toHaveCount(0, { timeout: 30_000 });
    expect(errors, 'The page logged browser errors').toEqual([]);
  });
}
