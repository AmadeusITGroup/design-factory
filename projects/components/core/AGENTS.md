# AGENTS.md

This package (`@design-factory/core`) is a framework-agnostic headless component library. It provides the core logic for UI
widgets without any framework-specific code or styling.

## Architecture

### Widget pattern

Every component follows the **Widget** pattern defined in `src/types.ts`:

- **Props**: input configuration, passed via `PropsConfig` (supports both raw values and reactive signals).
- **State**: derived reactive state exposed as `state$` (a single `ReadableSignal`) and individual `stores` (one
  `ReadableSignal` per state property, suffixed with `$`).
- **Api**: imperative methods for interacting with the widget.
- **Directives**: functions applied to DOM elements in the framework template layer.

Widgets are created by factory functions registered with `createWidgetFactory` (`src/utils/widget.ts`), which associates
a widget name used for hierarchical configuration injection.

### Key directories

- `src/components/`: widget implementations, one folder per component. Each folder has an `index.ts` barrel, a main
  implementation file, and a `.spec.ts` test file.
- `src/services/`: shared services (floating UI, focus tracking, nav manager, resize observer, transitions, etc.).
- `src/services/transitions/`: transition helpers (collapse, CSS transitions, simple class transitions).
- `src/utils/`: utility functions (stores, writables/validators, directives, internal helpers).
- `src/types.ts`: core type definitions (`Widget`, `Directive`, `PropsConfig`, `WidgetFactory`, etc.).
- `src/config.spec.ts`: tests for hierarchical configuration.

### Reactive primitives

The library uses `@amadeus-it-group/tansu` for reactive state management (`ReadableSignal`, `WritableSignal`). Props
are normalized using validators from `src/utils/writables.ts` (`typeBoolean`, `typeString`, `typeFunction`,
`typeNumber`, `createTypeEnum`, etc.) and the `INVALID_VALUE` sentinel.

### Extending widgets

Use `extendWidgetProps` (`src/services/extendWidget`) to compose widgets by merging additional props, state, and
behavior on top of an existing widget.

## Scripts

From the repository root:

- `npm run -w projects/components/core build`: builds the library with Vite and emits type declarations.
- `npm run test:core`: runs all unit tests with Vitest in Playwright/Chromium.
- `npm run -w projects/components/core test -- <path>`: runs a single test file. The path is relative to the package
  root, for example `src/services/positioning.spec.ts`.
- `npm run -w projects/components/core tdd`: runs tests in watch mode.
- `npm run -w projects/components/core typecheck`: type-checks the project with `tsc`.

## Writing a new component

1. Create a folder under `src/components/<name>/` with `index.ts` and `<name>.ts`.
2. Define Props, State, Api, and Directives interfaces.
3. Implement the factory function and register it with `createWidgetFactory`.
4. Use validators from `src/utils/writables.ts` for prop normalization.
5. Export the public API from the component's `index.ts`.
6. Add a colocated `.spec.ts` file.

## Events triggered by signal changes

Use these established patterns when a widget emits callbacks from reactive state:

- Use `bindableProp` for a two-way bindable prop so internal writes normalize the value and call its `onChange`
  callback.
- For a derived/internal value, call its callback from a `computed` inside `untrack()` and activate the lazy computed
  with `directiveSubscribe` on an appropriate directive.

The drawer uses both patterns in `src/components/drawer/drawer.ts`; `src/utils/stores.ts` defines `bindableProp`.

## Conventions

- Shared props across all widgets live in `src/components/commonProps.ts` (e.g. `className`).
- Components that need `extendWidgetProps` typically split common logic into a `common.ts` file
  (see `src/components/alert/`).
