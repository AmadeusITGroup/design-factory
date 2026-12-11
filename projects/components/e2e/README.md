# @design-factory/components-e2e

Playwright test suite for Design Factory components (Legacy, Angular, and experimental React).

## Commands

Run these commands from `projects/components/e2e`.

- `npm run e2e` - runs the Angular SSR server and the Legacy and Angular tests once
- `npm run e2e:ui` - runs the Angular development server and Playwright UI
- `npm run e2e:react` - runs the React SSR server and the shared component tests
- `npm run e2e:react:ui` - runs the React development server and Playwright UI

React checks the Angular screenshot and accessibility references with the same shared helper and tolerances.
Snapshot updates are disabled for React; missing references or mismatches fail in Playwright.

## Notes

- `playwright.config.ts` contains the `legacy` and `angular` projects.
- `playwright.react.config.ts` reuses the shared settings and contains only the `react` project.
- `@legacy` selects Legacy. `@non-legacy` selects Angular and React, subject to the React component list.
  `@angular` excludes React. Combine it with `@non-legacy` to select Angular only. `@react` selects React only.
- `react-components.json` lists the supported components for React test selection.
- All URLs are prefixed with `/legacy/` for legacy tests when using `page.goto()`.
- Add legacy routes in the Angular E2E app under `routes/<component>/legacy.<component>.<case>.ts` with inline templates.
  Put fixture components used by multiple routes under `src/app/shared/`, for example `src/app/shared/ag-grid/`.
  Prefix migrated legacy-only spec filenames with `legacy.`, like `legacy.tree.toggle.spec.ts`, and tag their tests `@legacy`.
  Leave room for focus outlines in the demo layout and use `crop: { target, padding }` to capture them without moving focused elements.
  Dark mode covers representative examples, both footer layouts, and all table snapshots. Interaction-state matrices stay light-only.
  To update their Linux screenshot references, run
  `npm run e2e:generate-snapshots:components -- --project=legacy`.
- Migrated demo cases use the scoped `.design-factory-v2` styles like other legacy fixtures. The separate unscoped demo run was retired with the old runner.
- Snapshots live under `src/specs/_local` (dev) and `src/specs/_snapshots` (CI), in `legacy` and `angular` subdirectories.
- A11y snapshots live under `src/specs/_a11y` with the same subdirectories.
- Test servers are `@design-factory/angular-e2e-app` and `@design-factory/react-e2e-app`.
- Page objects are provided by `@design-factory/page-objects`.

See `projects/react/README.md` for React setup, reference ownership, and optional CI validation, and
`doc/SNAPSHOTS_GUIDE.md` for Podman snapshot generation and verification.
