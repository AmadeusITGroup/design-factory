# Developing Design Factory

This guide covers working on Design Factory itself. To install it in an Angular application, see the [README](README.md#getting-started). To report an issue or submit a pull request, see [CONTRIBUTING.md](CONTRIBUTING.md).

## Set up your workspace

You need Git, Node.js (see [`.nvmrc`](.nvmrc) for the version used in CI), and npm.

Clone the repository (or your fork if you plan to contribute) and open its root directory.

Then install dependencies for all workspaces from the root lockfile:

```bash
npm ci
```

Run the commands below from the repository root. You don't need a global Angular CLI installation.

## Run locally

**Design Factory portal:** Use this for documentation, guidelines, and interactive demos. The start script prepares the required generated assets and runs in watch mode.

```bash
npm start
```

Open [localhost:4200](http://localhost:4200).

**Angular component test app:** Use this to try next-generation and legacy components in isolation.

```bash
npm run -w projects/angular/e2e-app start
```

Open [localhost:4201](http://localhost:4201).

## Build

| What to build            | Command                                     |
| ------------------------ | ------------------------------------------- |
| Design Factory packages  | `npm run build`                             |
| Production portal        | `npm run build:demo`                        |
| One workspace, e.g. core | `npm run -w projects/components/core build` |

Use `npm run -w <workspace-path> <script>` to run a script in a specific workspace without changing directories.

## Run tests and checks

Before running browser-based tests, install the same headless Chromium binary used in CI:

```bash
npx playwright install chromium-headless-shell
```

Run the suites that cover your change:

| What to test                       | Command                                   |
| ---------------------------------- | ----------------------------------------- |
| Next-generation Angular components | `npm run test:angular`                    |
| Legacy Angular components          | `npm run -w projects/design-factory test` |
| Framework-agnostic component logic | `npm run test:core`                       |
| Angular component end-to-end tests | `npm run e2e:components`                  |
| Portal end-to-end tests            | `npm run e2e:portal`                      |

The end-to-end scripts start their own applications. Stop existing servers if their ports conflict. To run just the Button end-to-end specs, use:

```bash
npm run e2e:components -- src/specs/button/
```

Use `npm run e2e:components:ui` or `npm run e2e:portal:ui` to inspect tests in Playwright UI.

For code quality, use `npm run lint`, `npm run format:check`, and `npm run typecheck`. For SCSS changes, choose `npm run stylelint` for global styles, `npm run stylelint:components` for shared component styles, or `npm run stylelint:demo` for portal styles.

## Find your way around

| If you're working on...        | Start here                                                                                                                                  |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Portal documentation or demos  | [Portal app](projects/portal/portal-app), [demos](projects/portal/demos)                                                                    |
| Design tokens or global styles | [Tokens](projects/tokens), [styles](projects/styles)                                                                                        |
| Angular components             | [Next-generation components](projects/angular/components), [legacy library](projects/design-factory)                                        |
| Shared behavior or styling     | [Component core](projects/components/core), [shared styles](projects/components/styles)                                                     |
| Component end-to-end coverage  | [Angular test app](projects/angular/e2e-app), [Playwright specs](projects/components/e2e), [page objects](projects/components/page-objects) |

Before changing a component, read the [component development guide](doc/COMPONENTS.md) for architecture, testing, documentation, and migration guidance. For React-specific commands and conventions, see the [React workspace guide](projects/react/README.md).
