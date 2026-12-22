# Experimental React

This workspace contains the private `@design-factory/react` package and a minimal React Router SSR application.
React unit and E2E tests run in the optional `react-experimental` CI job. Portal integration is deferred.

## Package

Prefer component subpaths such as `@design-factory/react/icon`, matching the Angular package's import convention.
For example:

```tsx
import { DfIcon, triangleExclamation } from '@design-factory/react/icon';

<DfIcon icon={triangleExclamation} />;
<DfIcon className="icon-df-logo" />;
<DfIcon
  icon={
    <svg viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="8" />
    </svg>
  }
/>;
```

The application must also load the DF theme, base styles, and fonts. The compiled styles package provides them through:

```ts
import '@design-factory/styles/bundle.css';
```

For applications that compile Sass, the test application's `app/styles.scss` shows the same imports used by the Angular
test application. Importing a component automatically includes its CSS, compiled from the existing shared SCSS.
The application does not need a separate component stylesheet import.

`DfIcon` renders a decorative `span` with `aria-hidden="true"`. It forwards native span attributes, event handlers,
styles, and refs. The `icon` property accepts a native SVG React element. SVG dimensions and accessibility attributes
are normalized during rendering, including on the server. Custom SVG uses JSX rather than Angular's `SafeHtml`.
An accessible name belongs on the surrounding control or text.

Both framework generators read `projects/components/icons/svg`. The React build exports the icons as tree-shakeable
React elements. The generated Font Awesome Pro artwork is not covered by Design Factory's BSD license, and Amadeus's
Pro license does not extend to external users. See the
[SVG asset notice](https://github.com/AmadeusITGroup/design-factory/blob/main/projects/components/icons/svg/NOTICE.md).
The package keeps React external and emits ES modules, declarations, and CSS. It is marked private.

Each styled component imports its local SCSS wrapper. Vite emits separate CSS assets, and the library build retains
static CSS imports in the corresponding JavaScript chunks. The application's bundler processes these imports for both
the browser and SSR. A raw Node.js import requires a CSS-aware build first. Each component has an explicit
`@design-factory/react/<component>/styles.css` export.

For Vite SSR, configure the application to process the installed package's CSS imports:

```ts
export default defineConfig({
  ssr: {
    noExternal: ['@design-factory/react']
  }
});
```

Vite processes workspace-linked packages by default, but installed packages need this setting for SSR.

### Build and pack

The build produces an independently installable `projects/react/components/dist` directory, following the Angular
package's delivery convention. It contains JavaScript, declarations, compiled CSS, a cleaned package manifest, this
README, and the license. SCSS imports are removed from declarations; application builds consume the emitted CSS.

From the repository root:

```bash
npm run build:react
npm pack ./projects/react/components/dist
```

Install the resulting tarball in a consumer application to use the built package without workspace links.
Pack the `dist` directory, not the source workspace. The package remains private and outside the release workflow.

### Shared style dependencies

Give each reusable stylesheet one owner. When Button is implemented, components that render it should import the
Button component, which imports its own CSS. Components that need only its styles can import the same stylesheet
module. Repeated references to that module can then be deduplicated by the application's bundler; component instances
do not insert their own style tags.

Do not compile the complete button SCSS independently into alert, modal, and other component stylesheets. Sass `@use`
deduplicates within one compilation, not across separate CSS outputs. Mixins can also emit repeated declarations;
automatic CSS imports do not remove arbitrary duplicate rules. Keep base button rules in the button stylesheet and
component-specific adjustments in the consuming component's stylesheet. Apply this pattern as components are added.

Config providers use React context, and shared private behavior lives in `src/utils`.

## Architecture decision records

Component-specific decisions live in each component README's `## ADR` section.

**Class names:** components build their `className` with [`clsx`](https://github.com/lukeed/clsx) (runtime dependency, already used by `@design-factory/core`). Chosen by the team on the Button PR.

**Core widgets:** `@design-factory/core` is a runtime dependency. Components may use their core widget when the team approves it for that component (see `AGENTS.md`).

## Local commands

Run these commands from the repository root:

```bash
npm run build:react
npm run test:react
npm run typecheck:react
npm run e2e:components:react
npm run e2e:components:react:ui
npm run e2e:generate-snapshots:react:verify
```

The E2E commands build and start their required applications through Wireit, then stop the servers when tests finish.
React uses port 4202; set `REACT_PORT` to change the SSR port. Angular uses port 4201; set `PORT` to change it.
The interactive React command uses the development server on port 4202.

React component unit tests run in Vitest browser mode with Playwright's headless Chromium, matching Angular's browser
test environment. React Testing Library renders and updates individual components. The shared Playwright E2E suite runs
against the application served with Node SSR and checks accessibility and screenshots.
`npm run test:react` runs the React unit tests independently; they are not included in the main `npm run test:ci` task.
If Chromium is not installed locally, run `npx playwright install chromium` once.

To start the SSR application manually:

```bash
npm run start:ssr -w projects/react/e2e-app
```

The application provides routes for the React components. React Router handles server rendering, hydration, and client
routing. The application implements the existing `__e2eNavigate` and `__e2eWhenStable` test hooks. Theme and RTL query
parameters are applied on the server and during client navigation. This is request-time SSR; build-time static
prerendering is not enabled.

Keep layout shared by related test routes in a `.module.css` file beside those routes. Use inline `style` props for
demo-specific colours and sizes. CSS Modules give shared classes local names so they do not affect unrelated examples.
Reserve `app/styles.scss` for the shared theme, base styles, and fonts. React Router includes the route CSS in
server-rendered pages.

## Shared tests and screenshots

The `react` project in `projects/components/e2e/playwright.react.config.ts` selects shared specs for components listed in
`projects/components/e2e/react-components.json`. The default Playwright configuration contains only the Angular projects.
React reuses the existing tests, fixtures, screenshot helper, tolerances, and page-object infrastructure.
Browser console errors, including recoverable hydration errors, fail the normal shared tests.

`@legacy` selects Legacy. `@non-legacy` selects Angular and React, subject to the React component list.
`@angular` excludes React. Combine it with `@non-legacy` to select Angular only. `@react` selects React only. Add a component to
`react-components.json` when it is ready. New shared specs within those components automatically run against React.

Angular owns the screenshot and accessibility references used by React. React reads `_snapshots/angular` in CI and
`_local/angular` locally, and always reads accessibility references from `_a11y/angular`. Its configuration sets
`updateSnapshots: 'none'`: missing references and mismatches fail directly in Playwright. React does not maintain
separate references. Generate or update references with Angular; do not pass snapshot-update flags to React tests.

Screenshot assertions use the shared helper's existing `maxDiffPixels` and colour threshold. No additional pixel
comparison runs after the tests. Playwright provides expected, actual, and difference images when screenshots fail.

For native local testing, generate the corresponding Angular references first, then run React. For Icon:

```bash
npm run e2e:components -- --project=angular specs/icon --update-snapshots=all
npm run e2e:components:react
```

Refresh the Angular references when its intended output changes. To verify React against the committed Linux
references with Podman:

```bash
npm run e2e:generate-snapshots:react:verify
```

This builds and tests React using the existing Podman machine and dependency caches. References remain unchanged.
Do not set `CI=1` on macOS or Windows outside this workflow. See `doc/SNAPSHOTS_GUIDE.md` for Podman setup and
Angular reference generation.

The PR workflow's optional `react-experimental` job runs independently of Angular validation. It runs React
typechecking, unit tests, and E2E tests against the committed Angular references. E2E builds and starts the React
SSR app. Failures are reported by Playwright, with reports and test results uploaded as
`experimental-react-e2e-results`. Keep this job out of the repository's required checks. React does not generate
snapshot patches or PR comments.
