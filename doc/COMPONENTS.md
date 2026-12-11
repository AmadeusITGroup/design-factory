# Component Development

This document defines how to build and validate next generation DF components.

It applies to:

- `projects/components/core`: framework-agnostic headless logic
- `projects/angular/components`: Angular components and framework integration
- `projects/components/styles`: shared component styles
- `projects/components/page-objects`: shared Playwright page objects
- `projects/components/e2e`: end-to-end test coverage
- `projects/angular/e2e-app`: component showcase routes used by e2e tests

## Architecture Overview

Next generation DF components can be built with 1 or 2 layers:

1. An optional headless core layer in `projects/components/core`.
   Use it when behavior is intended to be reusable outside Angular, already belongs to the shared widget model, or is
   complex enough to benefit from an independently tested framework-agnostic implementation.
2. An Angular wrapper layer in `projects/angular/components`.
   This layer owns Angular inputs/outputs/models, templates, DI configuration, content projection and Angular-specific
   integration.

State or derived values alone do not require a headless layer. Angular-specific behavior, including forms integration,
content queries and DI-driven coordination, can stay in the Angular layer. When a headless layer exists, keep its Angular
wrapper focused on framework integration.

Shared styling lives in `projects/components/styles` and is consumed by the Angular wrapper component stylesheets.

## Minimal Structure

Headless (optional):

- `projects/components/core/src/components/<component>/<component>.ts`
- `projects/components/core/src/components/<component>/<component>.spec.ts`
- `projects/components/core/src/components/<component>/index.ts`

Angular:

- `projects/angular/components/src/<component>/<component>.ts`
- `projects/angular/components/src/<component>/<component>.spec.ts`
- `projects/angular/components/src/<component>/<component>.config.ts` - only if DI configuration is necessary
- `projects/angular/components/src/<component>/index.ts` - exported by the package's `package.json`
- `projects/angular/components/src/<component>/README.md` - when component-level package documentation exists

E2E Testing:

- `projects/angular/e2e-app/src/app/routes/<component>/*`
- `projects/components/e2e/src/specs/<component>/*`
- `projects/components/page-objects/src/<component>.po.ts` - when a reusable page object adds value

Documentation:

- `projects/portal/portal-app/pages/components/<component>/developer.md`
- or the existing portal page set such as `overview.md`, `examples.md`, `api.md`, `guidelines.md`, and
  `accessibility.md`

Styling (optional):

- `projects/components/styles/<component>/*`

## Development Workflow

When adding or evolving a component, update every affected part of its slice. Do not create an optional layer only to
complete this list.

- The Angular component and, when it adds value, its headless widget and shared styles.
- Component configuration helpers when DI-based defaults are part of the public API.
- Package and portal documentation that describes the component.
- Migration guidance and schematic cases when the component already has migration support.
- Routes and test cases in `projects/angular/e2e-app` when e2e coverage needs dedicated scenarios.
- Page objects in `projects/components/page-objects` when interactions are reused across e2e tests.
- Tests across the relevant layers.

## Angular Rules

The Angular layer should stay thin and focused on Angular concerns.

- Treat the legacy API as migration input, not as a requirement. Preserve compatible behavior where it supports the new
  design, and document intentional differences.
- Expose Angular inputs, outputs and models as the public Angular API.
- Prefer signal inputs, outputs, models, queries and derived state.
- Angular 22 uses `OnPush` change detection by default. Omit the `changeDetection` metadata;
- New custom form controls should implement `FormValueControl`. Do not also implement
  `ControlValueAccessor`;
- User-facing strings in Angular should use `$localize` for default values.
- When a component exposes DI-based defaults, keep those strings in the component config API and mirror them in the
  headless layer when one exists.
- Keep entrypoints explicit: export the wrapper component and any public config helpers from the component package
  entrypoint.
- Use the `private` typescript modifier for private properties and methods. Properties and methods are considered private when they can be accessed in the component's own template, but should not anywhere else.

## Styling Rules

- Reusable component styles are located in `projects/components/styles/<component>` and should be imported from the
  Angular component using either `styles: "@use '@design-factory/components-styles/<component>';"` or a local wrapper
  stylesheet such as `styleUrls: ['./<component>.scss']` that imports the shared package styles.
- Use DF CSS variables for colors and typography and whenever a matching semantic token exists. Literal component
  geometry is acceptable when no token represents the design value. The component stylelint configuration enforces the
  token policy.
- Avoid introducing new Bootstrap component styling dependencies. DF styles mixins remain available for shared behavior
  such as focus rings and transitions.
- Public styled Angular components should use `ViewEncapsulation.None` explicitly.

## Documentation Rules

- Keep the package README, portal page set and implementation consistent when they describe the same public contract.
- Angular component READMEs use `API`, `Notes`, `ADR`, and `Future work` in that order.
  Include optional sections when they have useful content.
- Use `ADR` for recorded decisions and their rationale. Use `Future work` for open questions and proposals.
  Link to tracking issues when available.
- `developer.md` is developer-facing documentation for consumers of a specific component. It should focus on
  component-specific use cases and avoid information shared across all components.

## Migration Schematics

Component migration schematics and their migration guidance live in
`projects/angular/components/schematics/component-migration/<component>`.

When changing a component that already has migration support, review the migration slice alongside the component code and
documentation:

- `guide.md` should describe the current API, legacy API mappings, behavior changes, TODO codes, and manual-review policy.
- `test-cases/input` and `test-cases/output` should cover representative deterministic mappings and TODO-producing
  patterns.
- Schematic behavior should stay consistent with package `README.md`, portal documentation, and the actual Angular
  component inputs, outputs, selectors, imports, and supported content structure.

API changes that commonly require migration updates include renamed inputs or outputs, selector or import changes,
projected-content changes, rendered DOM or styling hook changes, removed legacy compatibility, and documentation changes
to the recommended migration path.

## Testing Rules

Each test scope has a specific location:

| Scope               | Location                                                        | Contains                                                                  |
| ------------------- | --------------------------------------------------------------- | ------------------------------------------------------------------------- |
| Headless unit tests | `projects/components/core/src/components/<component>/*.spec.ts` | Framework-independent widget state and behavior specs, when core exists.  |
| Angular unit tests  | `projects/angular/components/src/<component>/*.spec.ts`         | Angular component, form and optional core-integration specs.              |
| Component e2e tests | `projects/components/e2e/src/specs/<component>/`                | Browser scenarios, visual snapshots, accessibility and interaction specs. |

### Coverage Ownership

The checkmark indicates where a concern normally belongs, not the only layer where it may be tested. Add cross-layer
coverage when it exposes a different integration or failure mode; avoid repetition that adds no diagnostic or regression
value.

| Concern                                                         | Core unit | Angular unit |   E2E   |
| --------------------------------------------------------------- | :-------: | :----------: | :-----: |
| Defaults, `patch()` reactivity, derived state and transitions   |  &check;  |              |         |
| Prop normalization, framework-independent validation and API    |  &check;  |              |         |
| Angular inputs, outputs, models, DI and public methods          |           |   &check;    |         |
| Angular templates, content projection and queries               |           |   &check;    |         |
| Angular-to-core binding and state/config propagation, if used   |           |   &check;    |         |
| Angular form-control contracts and validation/error integration |           |   &check;    |         |
| Visual variants and visual regression                           |           |              | &check; |
| Accessibility structure, dynamic ARIA and axe checks            |           |              | &check; |
| Pointer, keyboard, focus and tab-order behavior                 |           |              | &check; |
| User-facing form flows and cross-component integration          |           |              | &check; |
| Intentional legacy/next-generation browser compatibility        |           |              | &check; |

### E2E Snapshots

- The experimental React components are documented in `projects/react/README.md`. The `react` Playwright project
  reuses shared component specs, the screenshot helper and its tolerances, and Angular screenshot and
  accessibility references. Run `npm run e2e:components:react` to verify components listed in
  `projects/components/e2e/react-components.json`. React never updates references; missing references and mismatches
  fail in Playwright within its optional CI job.

- Component e2e local snapshots are stored in `projects/components/e2e/src/specs/_local`.
- CI snapshots are stored in `projects/components/e2e/src/specs/_snapshots`.
- Running Angular component e2e without `CI=1` generates only missing local snapshots in `_local`.
- Angular CI updates the official `_snapshots` references and can provide a snapshot patch artifact on pull requests when they
  change.
- To regenerate official component snapshots locally, use the Podman-based workflow described in
  `doc/SNAPSHOTS_GUIDE.md`, for example `npm run e2e:generate-snapshots:components`.
- Do not run component e2e with `CI=1` directly on macOS or Windows outside the Podman workflow, because the generated
  snapshots will not match CI.

### Principles

1. **Let screenshots own visual assertions.**
   When a screenshot covers a visible outcome, do not repeat it with assertions on generated classes, computed styles or
   element geometry. Use direct DOM or style assertions only when the value is itself a documented contract or cannot be
   covered reliably by a screenshot. Screenshots do not replace accessibility or interaction assertions: use ARIA
   snapshots and axe for semantics, and assert observable state or focus changes for behavior.

2. **Use public APIs in tests.**
   Prefer `setInput()`, outputs, models, public methods and DOM queries over testing private implementation details.
   When no practical public hook exists, component specs may read internal state to verify propagation into the
   underlying widget or other wrapper internals.

3. **Disable animations in Angular unit tests when animation timing is not under test.**
   This keeps component specs stable and focused.

4. **Do not rely on manual change detection in component specs.**
   The project runs zoneless Angular. `fixture.detectChanges()` is forbidden; write tests against the actual runtime
   model used by the package.

5. **Match i18n verification to how the string is consumed.**
   Test config-based overrides in Angular component specs. Cover visible translated text in screenshots when its
   rendering matters, and cover accessible-only or dynamic text with ARIA assertions.

## Validation

When feasible for the touched scope, run the relevant checks:

- `npm run lint`
- `npm run format:check`
- `npm run stylelint:components` when shared component styles change
- `npm run test:core` when the headless layer changes
- `npm run test:angular`
- `npm run -w projects/design-factory test`
- `PORT=XXXX npm run e2e:components`
- `npm run build`
- check the component package README and complete portal page set for inconsistencies
- for migrated components, check `projects/angular/components/schematics/component-migration/<component>/guide.md` and
  run `npm run -w projects/angular/components test:schematics` when schematic behavior or golden cases change
