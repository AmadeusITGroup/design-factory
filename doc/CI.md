# Continuous integration

## On a pull request

The [PR planner](../scripts/ci/ci-pr-plan.js) ignores root Markdown files and `doc/` when selecting E2E suites.
If no changes remain, it skips component and portal E2E. Changes confined to `projects/portal/` and
`projects/angular/a2ui/` run only the two portal shards, including for portal Markdown pages.
All other changes run those shards plus three component shards covering Angular and Legacy together.

The PR checks workflow runs `react-experimental` when files under `projects/react/` change. If the job runs on a
`devin/react/` branch, its result is required by `e2e-tests`. [PR checks workflow](../.github/workflows/pr-checks.yml)

## On merge to main

Each push to `main` builds and uploads the portal, then requests a staging deployment. A separate workflow runs React typechecks, unit tests and component E2E against the merged commit. [Staging workflow](../.github/workflows/staging.yml) · [React workflow](../.github/workflows/react-experimental.yml)

## Full CI

Full CI checks `main` every day at **00:15 and 12:15 Paris time**. To check a branch manually, open **Actions → Full CI → Run workflow** and select the branch. Four jobs run in parallel.

- One core runner checks repository-wide formatting, ESLint, styles, portal images and types. It also builds the libraries and portal and verifies the generated A2UI catalog.
- A second runner tests the libraries, schematics and AI documentation tooling.
- A third runner runs Angular component E2E and the React typechecks, units and component E2E. It reuses successful React checks for the same commit when available.
- A fourth runner runs the portal common, script, app and demo unit tests, followed by portal E2E.

A failed check marks the workflow red. Open the failed step for its log and the run’s artifacts for any browser failure output. [Full CI workflow](../.github/workflows/full-ci.yml)
