# Component Migration Architecture

This document describes the Design Factory component migration schematics from legacy
`@design-factory/design-factory` and `@ng-bootstrap/ng-bootstrap` APIs to next-generation
`@design-factory/angular` APIs.

Component-specific deterministic rules, tests, and AI guidance live next to the migration schematics in
`projects/angular/components/schematics/component-migration/`.

## Ownership

The new Angular package owns component migration schematics.

This flow assumes `@design-factory/angular` is already installed in the consumer workspace. Installing or updating
packages is intentionally outside the component migration schematics; they only scan and rewrite supported component
usages.

## Current Flow

1. Scan one Angular project for registered legacy component usages:

   ```sh
   ng generate @design-factory/angular:component-migration --project <project>
   ```

2. Run one or more deterministic component migrations. For example:

   ```sh
   ng generate @design-factory/angular:migrate-alert --project <project>
   ```

3. Review the generated git diff.

4. Ask an AI tool to execute `.df-migration/prompt.md` when ready.

## Schematics

The root `component-migration` schematic is the discovery entry point. It loads the selected Angular project and prints
usage counts for every component migration registered in `registry.ts`.

Component schematics, such as `migrate-accordion`, `migrate-alert`, `migrate-badge`, `migrate-breadcrumb`, `migrate-button`,
`migrate-buttongroup`, `migrate-card`, `migrate-checkbox`, `migrate-dropdown`, `migrate-input`, `migrate-list-group`, `migrate-pagination`, `migrate-placeholder`, `migrate-popover`, `migrate-radio`, `migrate-rating`, `migrate-separator`, `migrate-tabset`, `migrate-toast`, `migrate-toggle`, and
`migrate-tooltip`, share the same project scanning pipeline but apply edits only for one component family. Passing
`--scan` to a component schematic uses the same count-only mode as the root scanner.

`migrate-input` handles associated labels, basic textual/numeric inputs and textareas together, including supported input groups and
addons, paired DF dropdowns, and associated field or standalone hints. Static `form-sm` / `form-lg` scopes are carried into component size inputs. Ambiguous numeric values, textarea input groups,
complex groups, and behavior-sensitive patterns are preserved with review TODOs.
Its mappings and scope are documented in the
[label and basic input migration guide](../projects/angular/components/schematics/component-migration/input/guide.md).

`migrate-placeholder` replaces empty static span/div/button/input loading placeholders with `DfSkeleton`, maps explicit dimensions
and animation, and adds review TODOs for dynamic, content-bearing or semantic hosts. It leaves native input placeholder
text and Angular `@placeholder` blocks unchanged. See the
[placeholder migration guide](../projects/angular/components/schematics/component-migration/placeholder/guide.md).

Example scan output:

```text
Design Factory component migration scan for project "app"
accordion: 2 usages
alert: 2 usages
breadcrumb: 2 usages
button: 2 usages
buttongroup: 2 usages
card: 2 usages
dropdown: 2 usages
separator: 2 usages
toggle: 2 usages
tooltip: 2 usages
```

Each component migration schematic applies deterministic edits by default. Passing `--scan` only counts usages without
changing files. The default migration path applies safe deterministic edits, adds TODO comments for ambiguous cases, and
writes the shared AI handoff files.

For example, `migrate-alert` writes:

```text
.df-migration/prompt.md
.df-migration/alert/guide.md
```

Running several component migrations augments `.df-migration/` with additional component guides. The shared prompt is
kept generic and tells the AI tool to read every generated `.df-migration/*/guide.md`.

## Architecture

The migration is a two-layer pipeline. A shared project scan finds Angular code that can be migrated, then each
component migration decides which template and source edits are safe for its API.

### Project Scan

The schematic first normalizes the consumer workspace into a small project model. Angular CLI workspaces are read from
their standard workspace configuration. Native Nx workspaces without `angular.json` are read from explicit
`project.json` files. Target names are not assumed: every target and its configurations can contribute a TypeScript
configuration, global style entrypoints, and Sass include paths. The first configured TypeScript project is used to
create the program, following its source files and path aliases instead of relying on file globs.

From that program, the migration collects the Angular surface needed for edits: component metadata, inline and external
templates, standalone imports, NgModule declarations/imports, and symbol links between components, modules, and imported
APIs. The root scanner uses this context to count legacy usages; component migrations use it to apply deterministic
edits.

### Stylesheet Discovery

Style-aware component migrations collect inline component styles, files referenced by `styleUrl` or `styleUrls`, and
global CSS/SCSS entrypoints configured on the project's targets. They follow local relative dependencies declared
with Sass `@use`, `@forward`, or `@import`, and CSS `@import`, including partial and index-file resolution. Imported files
inherit the entrypoint's provenance, so a partial imported by a configured global stylesheet remains a global migration
candidate even when both files are outside `sourceRoot`.

Package imports, URLs, `node_modules`, minified CSS, and files outside the workspace are not traversed. The deterministic
style pass parses selectors and adds component-specific
`TODO(df-migration <component>.style): [human]` comments for legacy hooks; it does not rename selectors or change style
declarations. The AI-assisted pass ignores these TODOs and stylesheets. A human can use the informational mappings in the
component guide to decide whether to remove or migrate each override.

### Passes And Edits

Each component migration runs template, source, and optional style passes. Template passes use Angular template parsing
to find legacy selectors, attributes, bindings, outputs, and structural patterns. Source passes use the TypeScript AST
to update imports and Angular scopes. Style passes use the shared stylesheet discovery pipeline and PostCSS selector
parsing. Indirect or behavior-sensitive cases, such as `imports: sharedImports`, are left with targeted
`TODO(df-migration ...)` comments instead of being guessed.

Template, source, and style changes are collected as text edits and applied through the schematic tree after each pass.
This lets the migration combine several small edits in the same file without rewriting the whole file. The deterministic
layer should stay conservative: migrate clear mechanical cases, preserve custom application code, and mark ambiguous
behavior for AI-assisted or manual review.

### Shared Tools

The implementation relies on:

- normalized Angular CLI or explicit Nx workspace configuration to select the migration target;
- the TypeScript compiler API for source files, imports, decorators, and symbol resolution;
- Angular template parsing for HTML and inline templates;
- PostCSS parsing for CSS/SCSS selectors and local stylesheet dependency discovery;
- shared edit helpers for source imports, template edits, TODO comments, and AI handoff files.

### Generated AI Handoff

After a deterministic migration, the schematic writes `.df-migration/prompt.md` and one guide per migrated component.
The prompt is generic, while component guides contain the migration-specific mapping, TODO codes, and manual-review
rules. These files make the second pass repeatable and keep AI instructions versioned with the migration code.

## Adding A Component Migration

To add a component migration:

1. Create `projects/angular/components/schematics/component-migration/<component>/`.
2. Add the scan logic, template pass, source pass, and style pass when the component replaces legacy style hooks.
3. Add a component guide describing deterministic mappings, TODO codes, and AI/manual expectations.
4. Register the migration so the root scan and direct schematic can find it.
5. Make sure its public schematic name starts with `migrate-` if it should appear in the generated v23
   `component-migration-help` ng-update message.
6. Add input/output test cases for standalone, NgModule, external-template, unsupported, and idempotency-relevant cases.
7. Reuse shared source/import helpers before adding component-specific TypeScript manipulation.

## AI Handoff

The deterministic migration does not try to finish every case. It prepares a reviewable diff and writes `.df-migration/`
artifacts for the second phase.

The generated prompt tells the AI tool to:

- use the current working tree and `git diff` as source of truth;
- read all generated component guides;
- inspect installed Design Factory and ng-bootstrap source code or typings when behavior is unclear;
- resolve migration TODOs and remaining legacy APIs only for guided components;
- preserve unrelated behavior and custom code;
- run project-appropriate validation when the command is clear.
