# How to update e2e snapshots

## Overview

There are two E2E suites that own snapshot references:

- **Component snapshots** (`projects/components/e2e/`): visual and accessibility snapshots for Angular and Legacy DF components. The legacy project renders components with the Design Factory namespace.
- **Portal snapshots** (`projects/portal/e2e/`) — visual snapshots for portal-owned navigation and documentation experiences.

Both suites have two kinds of snapshots:

- **CI snapshots** (official) — committed to the repository, used as the reference on every PR. These are the source of truth.
- **Local snapshots** (gitignored) — generated when running tests on a non-Linux machine, used only for quick local iteration. They are never compared against CI.

The CI snapshots can be updated in two ways:

1. **Via the PR patch** — when a PR causes snapshot changes, CI automatically generates a `screenshots.patch` file, comments on the PR with a download link, and fails the build. Apply the patch and commit to resolve it.
2. **Proactively via Podman** — run the tests inside a Linux container locally to generate identical snapshots before pushing, avoiding a CI failure altogether.

---

## Components snapshots (`projects/components/e2e/`)

### How it works

`projects/components/e2e/playwright.config.ts` switches directories based on the `CI` environment variable:

```ts
snapshotPathTemplate: `{testDir}/${CI ? '_snapshots' : '_local'}/{projectName}/{testFileDir}/{arg}{ext}`,
updateSnapshots: CI ? 'changed' : 'missing',
```

- With `CI=1`: snapshots go to `_snapshots/`, existing ones are updated when they differ.
- Without `CI`: snapshots go to `_local/` (gitignored), only missing ones are created.

### How CI handles snapshot failures

On every pull request, the `e2e-tests` job in `.github/workflows/pr-checks.yml`:

1. Runs `npm run e2e:components` with `CI=1` (set automatically by GitHub Actions).
2. If any file under `_snapshots/` or `_a11y/` changed, it creates a `screenshots.patch` binary diff and uploads it as a build artifact.
3. Comments on the PR with a download link and instructions to apply it.
4. **Fails the build** until the updated snapshots are committed.

To resolve a failing build, download the patch from the PR comment and apply it.

### How to regenerate snapshots locally with Podman

Because snapshots are pixel-level comparisons, they must be generated in the same Linux environment as CI. On macOS or Windows, use **Podman** to run the tests inside the same container that Playwright provides.

**Prerequisites:**

- [Podman](https://podman.io/) installed
- At least one Podman machine initialized:

```bash
podman machine init   # only needed once
```

The script automatically starts the machine for you. If you have multiple machines it uses the one marked as default; otherwise it picks the first available one.

**Regenerate snapshots** from the repository root:

```bash
npm run e2e:generate-snapshots:components
```

To run only specific tests, pass extra arguments after `--` (they are forwarded to Playwright):

```bash
npm run e2e:generate-snapshots:components -- specs/alert
```

This script works on macOS, Linux and Windows. It automatically reads the `@playwright/test` version from `package.json` and uses the matching Playwright image (`mcr.microsoft.com/playwright:vX.Y.Z-noble`), so the image tag never needs to be updated manually.

### Experimental React

The `react` project in the shared component suite tests the experimental React components.
It verifies the Angular screenshot and accessibility references with the existing shared helper and tolerances.
React never generates or updates references; missing references and mismatches fail directly in Playwright.

Verify React against the committed Linux references with Podman:

```bash
npm run e2e:generate-snapshots:react:verify
```

Generate or update approved references with `npm run e2e:generate-snapshots:components` when Angular output changes.
For native local testing, generate the corresponding `_local/angular` references with Angular first, then run
`npm run e2e:components:react`. See `projects/react/README.md` for local commands and optional CI validation.

The container uses the repository registry and authentication from the user's `.npmrc`. If you need a registry
override, the script forwards `npm_config_registry` and `npm_config_replace_registry_host` to Podman. For example,
when all required dependencies are available on the public registry:

```bash
npm_config_registry=https://registry.npmjs.org npm_config_replace_registry_host=always npm run e2e:generate-snapshots:react:verify
```

### Review changed screenshots locally

Generate an offline visual report for all official screenshot PNGs that differ from `HEAD`:

```bash
npm run e2e:snapshot-report
```

The comparison includes committed, staged, unstaged and untracked screenshot changes. Open
`snapshot-report/snapshot-report.html` in a browser to scan the diff gallery or expand a snapshot row to review
highlighted pixel differences, an opacity-controlled overlay and side-by-side images. Hover either side-by-side image to
overlay the highlighted diff. Component tabs filter the gallery and table together. The generated directory is
gitignored.

To review all screenshot changes on a branch instead, choose another Git base:

```bash
npm run e2e:snapshot-report -- --base origin/main
```

Use `--output <directory>` to change the report location or `--threshold <0..1>` to override the default pixelmatch
threshold of `0`.

### Pull request snapshot review

The PR planner selects **Snapshot review** when the diff changes official component or portal baseline PNGs. The job uploads
the self-contained `snapshot-report.html` file as a seven-day artifact and creates or updates one persistent PR comment
with the total modified, added and removed snapshots and a link to open the interactive report.

To see the plan locally, run `npm run ci:pr:plan` from the repository root. Like the report, it compares the working tree
with `HEAD` by default and includes untracked files unless Git ignores them. Use `npm run ci:pr:plan -- --base origin/main`
to compare with a different base.

If a later push reverts all baseline PNG changes, the job is skipped and the earlier review comment stays on the PR.

This review is informational and separate from the E2E snapshot failure flow. The latter compares committed snapshots
with screenshots regenerated by CI and provides `screenshots.patch` when the branch needs an update.

**Notes:**

- An Angular SSR warning about `localhost` SSRF prevention appears in the output — this is harmless and does not affect test results.
- Never run `CI=1` without Podman on macOS or Windows: snapshots will be generated with the host OS font rendering and will not match CI.

---

## Portal snapshots (`projects/portal/e2e/`)

Portal snapshots use the same `_local` and `_snapshots` convention as component snapshots. Run the portal suite locally to
create host-specific snapshots:

```bash
npm run e2e:portal
```

From `projects/portal/e2e`, use `npm run e2e` to run the same suite or `npm run e2e:ui` to open Playwright UI.

Generate the committed Linux snapshots with Podman:

```bash
npm run e2e:generate-snapshots:portal
```

Extra Playwright arguments can be appended after `--`, as with component snapshot generation.
