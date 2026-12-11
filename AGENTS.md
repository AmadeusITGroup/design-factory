# AGENTS.md

This repository contains several projects delivering a design system called Design Factory (DF).

Each project may contain an `AGENTS.md` file with more precise guidance about that project. Always check for an `AGENTS.md` file in the project you are working on, and follow its instructions before running any command or making any changes.

## Key project directories

- `projects/portal/portal-app`: source code for the DF portal with documentation, guidelines and demos.
- `projects/tokens`: source code for design tokens, the core of the design system.
- `projects/styles`: source code for the DF styles, including CSS variables and mixins. Based on Bootstrap 5 CSS with
  customizations, DF tokens + additional styles.
- `projects/portal/demos`: source code for demo components used by the DF Portal.
- `projects/design-factory`: source code for the legacy DF components based on Angular, ng-bootstrap and AgnosUI.
- `projects/angular/components`: source code for next generation Angular components.
- `projects/angular/a2ui`: `@design-factory/a2ui`, the Design Factory renderer catalog for the A2UI agent-driven UI protocol.
- `projects/angular/e2e-app`: test application for legacy and next generation Angular components, used for e2e testing.
- `projects/components/styles`: shared SCSS primitives for DF components.
- `projects/components/e2e`: e2e test suite for the DF components using Playwright and `angular/e2e-app`.
- `projects/components/page-objects`: shared Playwright page objects used by e2e suites.
- `projects/components/core`: optional framework-agnostic headless package for reusable component behavior.

## Scripts

Run these commands from the repository root. Use `-w` to select a workspace. For example,
`npm run -w projects/components/core typecheck` checks the headless library.

- `npm run build`: builds all publicly delivered packages.
- `PORT=XXXX npm run e2e:components`: run the Angular component E2E suite.
- `npm run e2e:components:react`: run the shared component E2E suite against React.
- `npm run e2e:portal`: run the portal E2E suite. Use `npm run e2e:portal:ui` to open Playwright UI.
- `npm run lint`: run the linter for all projects.
- `npm run stylelint`: run the style linter for `projects/styles`.
- `npm run stylelint:components`: run the style linter for shared component styles.
- `npm run stylelint:demo`: run the style linter for `projects/portal/portal-app`.
- `npm run format:check`: run the formatter checks for all projects.
- `npm run test:core`: run unit tests for framework-agnostic component core logic.
- `npm run test:angular`: run unit tests for next‑gen DF components (`projects/angular/components`).
- `npm run -w projects/design-factory test`: run unit tests for legacy DF components.

PR CI runs Prettier and ESLint on changed files. Use `npm run format:check` and `npm run lint` for repository-wide checks.

## Local servers

Use local servers when you need to inspect the running application in the browser. Start the server, use
Chrome/Playwright to open `http://localhost:XXXX`, then stop the server when done.

- `npm start -- --port XXXX`: serve the DF portal (`projects/portal/portal-app/`) in watch mode
- `npm run -w projects/angular/e2e-app start -- --port XXXX`: serve the `projects/angular/e2e-app` in DEV mode
- `PORT=XXXX npm run -w projects/angular/e2e-app start:ssr`: build then start the `projects/angular/e2e-app` in SSR mode
  using Express.

## DF Components

- `doc/COMPONENTS.md` is mandatory reading before making changes to DF components, their tests, shared component core
  logic, e2e coverage, or component documentation.
- When changing a next generation component public API, documentation, rendered DOM contract, or legacy compatibility
  notes, check whether `projects/angular/components/schematics/component-migration/<component>/guide.md` and related
  schematic test cases must be updated to keep migration guidance in sync.

## Development guidelines

- Follow existing patterns; prefer small, targeted changes.
- Write the simplest code that works and is easy to understand. Avoid over-engineering for rare edge cases unless
  specified; preserve existing behavior.
- Follow existing eslint (`eslint.config.js`), stylelint (`.stylelintrc`) and prettier (`.prettierrc`) rules.
- Run the relevant validation commands for the touched scope when feasible; otherwise state what was not run.

## Working agreements

- Never commit or push code unless explicitly asked to do so.
- Ask for help if you are unsure about anything, including the contribution process, coding standards, or project
  structure.
- Commit messages must follow the format defined in [CONTRIBUTING.md](CONTRIBUTING.md#commit-message-syntax).
