# Separator Migration Guide

This guide is used by AI-assisted migration after the deterministic `migrate-separator` schematic has run.

Use it together with the user's current working tree and current git diff. The diff shows which safe changes were made
by the schematic and which `TODO(df-migration ...)` comments still need review.

## Legacy API

Legacy horizontal separators use the native `<hr>` element styled by Bootstrap and Design Factory:

```html
<hr />
<hr class="my-3" />
```

Legacy vertical separators commonly use an empty element with the `vertical-separator` class and explicit separator
semantics:

```html
<div role="separator" aria-orientation="vertical" class="vertical-separator mx-2"></div>
```

Dropdown menus may use:

```html
<hr class="dropdown-divider" />
```

Some applications also have empty custom elements with `role="separator"`, custom classes, or local CSS targeting
`hr` and `.vertical-separator`.

## New API

New separators use `DfSeparator` from `@design-factory/angular/separator`:

```ts
import { DfSeparator } from '@design-factory/angular/separator';
```

```html
<df-separator /> <df-separator orientation="vertical" />
```

The component applies `role="separator"`, `aria-orientation`, and its visual orientation classes internally. It has no
default margin. Its horizontal line uses `background-color`, not the legacy `<hr>` border.

## Deterministic Schematic Changes

The schematic handles these changes when syntax is local and unambiguous:

- native `<hr>` -> `<df-separator />`;
- empty static `.vertical-separator` elements -> `<df-separator orientation="vertical">`;
- empty static `role="separator"` elements -> horizontal or vertical `df-separator` based on `aria-orientation`;
- removal of redundant static `role="separator"`, `aria-orientation`, `vertical-separator`, and `dropdown-divider`;
- preservation of unrelated attributes, bindings, structural context, IDs, QA attributes, and classes;
- legacy horizontal default margin preservation using spacing utilities:
  - no base vertical margin -> `my-6`;
  - only a base top margin -> add `mb-6`;
  - only a base bottom margin -> add `mt-6`;
  - existing base `m-*` or `my-*` -> preserve it without adding another margin;
- dropdown-aware migration inside both `ngbDropdownMenu` and `<df-dropdown>` without adding the normal `my-6`;
- standalone `DfSeparator` imports for standalone components and declaring NgModules;
- TODO comments for review and patterns that require AI or human decisions.

The separator and dropdown schematics can run in either order. Dropdown migration preserves separator markup and
recognizes both `<hr>` and `<df-separator>` as valid menu content. Separator migration recognizes both legacy and
migrated dropdown menu structures.

Do not repeat deterministic changes unless the schematic missed a local occurrence.

## TODO Codes

TODO comments may include `[human]`.

Verify every TODO and remove it only when the underlying issue is actually resolved. Preserve `[human]` TODO comments
unchanged so a human can review them after the AI-assisted pass. `[human]` does not forbid AI-assisted edits around the
comment when the intent is clear; it means the final result must remain visible for human verification.

### `separator.review`

The separator was migrated automatically. Verify:

- horizontal spacing;
- line color and thickness;
- surrounding layout and responsive visibility;
- semantic placement between content regions;
- vertical separator height and parent flex/stretch behavior.

Remove the TODO when the result is correct.

### `separator.custom-styles`

The migrated separator has custom classes, inline styles, style bindings, or dynamic class logic.

Review the preserved attributes and classes manually. The legacy horizontal rule drew its line with `border-top`, while
`DfSeparator` draws its line with `background-color`, so border utilities may no longer preserve the old appearance.
Keep the `[human]` TODO until the visual behavior is verified. See `separator.style` for manual selector mappings.

### `separator.style`

The schematic found a CSS or SCSS selector that references a legacy separator element or class.

Human review only. AI must not investigate or change this TODO or any stylesheet. The mapping below is for manual
migration.

| Legacy selector       | New selector                            | Notes                                                                                             |
| --------------------- | --------------------------------------- | ------------------------------------------------------------------------------------------------- |
| `hr`                  | `df-separator` / `.df-separator`        | Retarget only overrides that were intended for migrated Angular separators.                       |
| `.vertical-separator` | `.df-separator-vertical`                | A retained application class is preferable when the customization is local to one use case.       |
| `.dropdown-divider`   | `df-dropdown df-separator`              | Dropdown migration leaves divider markup for the separator schematic to migrate.                  |
| Border declarations   | Background color or separator token     | `DfSeparator` draws its line with `background-color`, not the legacy horizontal-rule border.      |
| Width or height       | Orientation class or retained app class | Horizontal thickness is height; vertical thickness is width. Parent height still controls length. |

### `separator.non-visual-hr`

The `<hr>` has `border-0` and was left unchanged. It may be used only to create spacing. Converting it directly would
introduce a visible line because `DfSeparator` has its own background.

Inspect the surrounding layout:

- replace it with margin or padding on adjacent content when it is spacing-only;
- remove it if it has no remaining purpose;
- convert it to `df-separator` only when a visible separator is intended.

Keep the `[human]` TODO after any change for final review.

### `separator.dynamic-orientation`

Orientation is conditional, bound, or conflicting and the element was left unchanged.

Convert clear expressions to the new input:

```html
<df-separator [orientation]="vertical ? 'vertical' : 'horizontal'" />
```

Do not infer orientation from unrelated dynamic classes. Keep the `[human]` TODO until both layout states are verified.

### `separator.non-empty`

A semantic separator contains text or child markup and was left unchanged. `DfSeparator` renders no content.

Determine whether the old element is:

- a textual delimiter such as `|`, `-`, or a bullet, which should generally remain text;
- generated document/email content, which cannot instantiate an Angular component;
- a true visual separator whose child content should be moved elsewhere before conversion.

Keep the `[human]` TODO after any structural change.

### `separator.indirect-component-imports`

The component needs `DfSeparator`, but its Angular `imports` metadata is not a simple array literal.

Inspect the referenced value or expression. Add `DfSeparator` to the actual imports list only when the shape is clear.
Preserve the TODO when the imports value is computed, shared, or otherwise ambiguous.

## Non-Angular HTML

The schematic only processes Angular component templates. It intentionally does not rewrite:

- strings later assigned through `[innerHTML]`;
- Mustache, email, PDF, or server-rendered HTML templates;
- arbitrary TypeScript strings outside `@Component` template metadata.

Do not insert `<df-separator>` into such HTML. Angular will not instantiate the component there. Native `<hr>` remains
appropriate unless the rendering flow is redesigned as Angular template content.

## Validation

After AI-assisted separator migration:

1. Review every `TODO(df-migration separator.*)` comment.
2. Search Angular templates for unexpected remaining `<hr`, `vertical-separator`, and `role="separator"` usages.
3. Search styles for `hr`, `.vertical-separator`, `dropdown-divider`, and custom separator class selectors.
4. Confirm dropdown dividers have compact menu spacing and no `dropdown-divider` class.
5. Confirm vertical separator parents provide intentional height or stretch behavior.
6. Confirm `DfSeparator` appears exactly once in each required standalone or NgModule imports scope.
7. Leave native `<hr>` in non-Angular HTML strings unless that content is refactored.
8. Run the narrowest useful typecheck/build and relevant visual tests for affected projects.
