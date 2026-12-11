# AGENTS.md

`@design-factory/react` reimplements the next-generation Angular components (`projects/angular/components`) in React.
Angular is the specification: the React version must look the same (same screenshots), expose the same
accessibility tree and behave the same in the shared e2e tests.

Read `doc/COMPONENTS.md` and `projects/react/README.md` before starting.

## Dependencies

React components may depend only on `react`, `@design-factory/components-styles`, the DF tokens/styles and, when
the team approves it for a component, `@design-factory/core`. Never import `@design-factory/angular` or anything
from Angular.

## Where the specification lives

For a component `<c>`:

- Angular API and docs: `projects/angular/components/src/<c>/`
- Shared styles: `projects/components/styles/<c>/`
- Shared e2e specs: `projects/components/e2e/src/specs/<c>/`
- ARIA references: `projects/components/e2e/src/specs/_a11y/angular/<c>/`
- Page objects: `projects/components/page-objects/`
- Demo routes to mirror: `projects/angular/e2e-app/src/app/routes/<c>/` (ignore `legacy.*` files)
- Core widget and behaviour specs: `projects/components/core/src/components/<c>/`

## Conventions

Props instead of inputs, `on<Event>` callbacks instead of outputs, controlled plus uncontrolled
(`value`/`defaultValue` style) for two-way bindings, `children` or subcomponents for content projection, React
context for what Angular provides through DI config.

## Implementation

- A component is either implemented purely in React or based on its `@design-factory/core` widget. An existing core
  implementation does not mean the React component must use it: the team decides per component.
- Follow the structure of existing components: `src/<c>/<c>.tsx`, `<c>.scss`, `<c>.spec.tsx`, `index.ts`, `src/<c>/README.md`,
  optional `<c>.config.tsx` (configuration context, provider and private hook when the component has configuration),
  export from `src/index.ts`. Add the `<c>` entry point like existing components: `exports` and build `files` in
  `projects/react/components/package.json`, and `build.lib.entry` in `vite.config.ts`.
- Each component README follows the Angular component README format (`## API`, `## ADR`), without the Migration section.
  Put component-specific docs and decisions there, never in `projects/react/README.md`. That file is only for package-level content.
- Styles: `@use '@design-factory/components-styles/<c>';` Additional React-specific styles on top of the shared ones
  are allowed only after the team confirms them: if the shared style does not fit React, stop and ask.
- Transitions: use the private `src/utils` helpers (`whenTransitionsEnd`, `useCollapse`) and the shared transition
  classes. Do not use `transitionend` listeners or timeouts.
- Add e2e-app routes in `projects/react/e2e-app/app/routes/<c>/` with the same URLs and the same rendered content as
  the Angular demo routes, and register them in `app/routes.ts`. The React e2e-app must not import or depend on files
  under `projects/angular/`. Copy only the Angular demo styles the React route needs into a local CSS module.
- Every component implemented in React must be listed in `projects/components/e2e/react-components.json`.
- Follow the test ownership table in `doc/COMPONENTS.md`. Unit tests (`<c>.spec.tsx`) cover only the React API and React
  usage: callbacks, controlled/uncontrolled state, refs and forwarded attributes, context providers and behavior on
  unmount. Do not unit test what the shared e2e specs cover: CSS classes and visual variants, icons, roles and ARIA,
  keyboard and pointer interaction, visual transition states. SSR is covered by the e2e app, which runs server-side
  rendered. Private `src/utils` helpers can have their own unit tests.

## Definition of done

All of these pass locally and in CI. `main` can already have React failures in other components, for example after an
Angular change that React has not followed yet. If a failure also happens on `main`, do not fix it in the same pull
request: list it in the pull request description, stop and ask.

- `npm run typecheck:react`
- `npm run test:react`
- `npm run lint`
- `npm run format:check`
- `npm run build:react`
- `npm run e2e:components:react` (screenshots and ARIA, no skipped or modified tests). The `<c>` specs must actually
  run: check that they appear in the results.

In CI, React checks run in the `react-experimental` job. On `devin/react/` branches it is required: the `e2e-tests`
check fails if it fails. On other branches it is informative only and does not fail the pull request, so check that
job's own result, not only the overall status.

Never update snapshots or ARIA references to make React pass, never add `.skip`/`.only`, never weaken a test. If an
e2e test cannot pass, stop and explain why in the PR.

## Pull requests

- One component per PR; update `projects/react/README.md` only for package-level changes.
- Record every decision the team makes during the work (API, standalone or core, extra styles, deviations from
  Angular) in the component README's `## ADR` section.
- Record package-level decisions in the "Architecture decision records" section of `projects/react/README.md`.
- Commit messages follow [CONTRIBUTING.md](../../CONTRIBUTING.md#commit-message-syntax) and the repository history,
  for example `feat(react): add button component`. Do not add issue or pull request numbers: merging adds them.
- Use the pull request template.
- In the PR description, list anything you were unsure about.
