# Tooltip Migration Guide

This guide is used by AI-assisted migration after the deterministic `migrate-tooltip` schematic has run.

Use it together with the user's current working tree and current git diff. The diff shows which safe changes were made
by the schematic and which `TODO(df-migration ...)` comments still need review.

## Legacy API

Legacy tooltips are based on `NgbTooltip` / `NgbTooltipModule` from `@ng-bootstrap/ng-bootstrap/tooltip` or
`@ng-bootstrap/ng-bootstrap`, often exposed through legacy Design Factory helpers:

- `DfTooltipModule`
- `DfTooltipTruncateDirective`
- `dfTooltipTruncate`
- `NgbTooltipConfig`
- `ngbTooltip`
- `placement`
- `tooltipClass`
- `disableTooltip`
- `animation`
- `triggers`
- `autoClose`
- `container`
- `#tooltip="ngbTooltip"`

Legacy tooltip content can be plain text, a dynamic expression, or an `ng-template`.

## New API

New tooltips use the standalone `DfTooltip` directive from `@design-factory/angular/tooltip`:

```ts
import { DfTooltip, provideDfTooltipConfig } from '@design-factory/angular/tooltip';
```

Common template forms:

```html
<button dfTooltip="Short helpful text">Button</button>
<button [dfTooltip]="tooltipText" dfTooltipPlacement="vertical" dfTooltipSize="sm">Button</button>
<button dfTooltip="Disabled reason" [dfTooltipDisabled]="enabled">Button</button>
<button dfTooltip="No animation" [dfTooltipAnimated]="false">Button</button>
```

Supported placement values include `top`, `bottom`, `start`, `end`, aligned variants such as `top-start`, and the
`auto`, `vertical`, and `horizontal` shortcuts. Supported sizes are `sm`, `md`, and `lg`.

When the legacy tooltip combines `ngbTooltip` with `dfTooltipTruncate`, the new equivalent is the standalone
`DfOverflowTooltip` directive from `@design-factory/angular/tooltip/overflow`, which displays an ellipsis icon with a tooltip when the element content overflows:

```ts
import { DfOverflowTooltip } from '@design-factory/angular/tooltip/overflow';
```

```html
<span dfOverflowTooltip>Overflowing text</span>
<span
  [dfOverflowTooltip]="text"
  dfOverflowTooltipPlacement="start"
  dfOverflowTooltipSize="sm"
  [dfOverflowTooltipAnimated]="false"
  >{{ text }}</span
>
```

`DfOverflowTooltip` supports the same content, placement, size, and animated inputs as `DfTooltip` (prefixed with
`dfOverflowTooltip` instead of `dfTooltip`), but it has **no** disabled input, because visibility is already driven by
overflow detection.

## Deterministic Schematic Changes

The schematic handles these changes when syntax is local and unambiguous:

- A plain `ngbTooltip` migrates to `dfTooltip` (`dfTooltip*` inputs).
- `ngbTooltip` combined with `dfTooltipTruncate` migrates to `dfOverflowTooltip` (`dfOverflowTooltip*` inputs) instead of
  `dfTooltip`.
- when the migrated `dfOverflowTooltip` content exactly matches the element's own rendered content (static text,
  interpolation, or i18n-marked text with matching translation status on both sides), the now-redundant
  `dfOverflowTooltip` value (and its `i18n-` counterpart) is removed, because `dfOverflowTooltip` reuses the
  element content by default. This only happens for elements whose children are plain text/interpolation (no nested
  markup) and where legacy content and host text agree on whether they are i18n-marked; mismatched i18n or
  non-matching text is left untouched for manual/AI review.
- `ngbTooltip` -> `dfTooltip` / `dfOverflowTooltip` for static plain text, interpolated text, and bound content
  expressions
- `i18n-ngbTooltip` -> `i18n-dfTooltip` / `i18n-dfOverflowTooltip` when the tooltip content is migrated
- `placement` -> `dfTooltipPlacement` / `dfOverflowTooltipPlacement`
- static `left` / `right` placements -> `start` / `end`
- static `auto` placements are preserved, for example `top auto` -> `top auto`
- `tooltipClass="tooltip-inner-sm"` -> `dfTooltipSize="sm"` / `dfOverflowTooltipSize="sm"`
- `tooltipClass="tooltip-inner-lg"` -> `dfTooltipSize="lg"` / `dfOverflowTooltipSize="lg"`
- unsupported static or dynamic `tooltipClass` -> removed with a `[human]` TODO
- `animation` -> `dfTooltipAnimated` / `dfOverflowTooltipAnimated`
- `disableTooltip` -> `dfTooltipDisabled` for plain tooltips; removed with a `[human]` TODO when combined with
  `dfTooltipTruncate`, because `dfOverflowTooltip` has no disabled input
- orphan `i18n-ngbTooltip` removal with a `[human]` TODO when no tooltip binding exists on the element
- custom `triggers` removal for migrated tooltips because the new tooltip has fixed trigger behavior
- `openDelay` -> `dfTooltipOpenDelay` and `closeDelay` -> `dfTooltipCloseDelay` for plain tooltips.
  Static values, including zero, and bound expressions are preserved. Omitted inputs use the configured DF defaults
  (200 ms each unless overridden).
- `container` removal, the new tooltip appends its window to `document.body` or to the closest open dialog
- standalone `DfTooltip` and/or `DfOverflowTooltip` imports where needed
- direct standalone `NgbTooltip` imports replaced or removed when no legacy tooltip remains in that component scope
- unused `DfTooltipTruncateDirective` import cleanup
- legacy tooltip module imports such as `NgbTooltipModule` and `DfTooltipModule` are preserved with TODOs for
  second-pass verification
- TODO comments for cases that need review or AI/manual migration

Do not repeat these changes unless the schematic missed a local occurrence.

## TODO Codes

TODO comments may include `[human]`.

Verify every TODO and remove it only when the underlying issue is actually resolved. Preserve `[human]` TODO comments
unchanged so a human can review them after the AI-assisted pass. `[human]` does not forbid AI-assisted edits around the
comment when the intent is clear; it means the final result must remain visible for human verification.

### `tooltip.review`

The tooltip was migrated automatically. Verify behavior and visual appearance.

Keep or remove this TODO based on review. If no behavior issue is found, remove it.

### `tooltip.style`

The schematic found a CSS or SCSS selector that references legacy tooltip elements, classes, or Angular attributes.
Both legacy and new tooltip windows can be rendered under `document.body` or an open dialog, outside the component that
owns the trigger.

Human review only. AI must not investigate or change this TODO or any stylesheet. The mapping below is for manual
migration.

Component-specific mapping:

| Legacy selector                                               | New selector or API                                        | Notes                                                                                                                                  |
| ------------------------------------------------------------- | ---------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `[ngbTooltip]`                                                | `[dfTooltip]`                                              | This selector targets the trigger element, which remains in its original component.                                                    |
| `ngb-tooltip-window`, `.tooltip`                              | `df-tooltip-window`, `.df-tooltip-window`                  | The new tooltip window is appended to `document.body` or to the closest open dialog.                                                   |
| `.tooltip-inner`                                              | `.df-tooltip-window`                                       | New tooltip text is rendered directly in the window; there is no inner wrapper.                                                        |
| `.tooltip-inner-sm`, `.tooltip-inner-lg`                      | `dfTooltipSize` / `.df-tooltip-sm`, `.df-tooltip-lg`       | Prefer the size input on the trigger.                                                                                                  |
| `.tooltip-arrow`                                              | No replacement                                             | The new tooltip does not render the Bootstrap arrow element.                                                                           |
| `[dfTooltipTruncate]`                                         | No replacement                                             | Overflow-only tooltip behavior must be rebuilt or removed.                                                                             |
| `.df-font-sm .tooltip .tooltip-inner`, similar ancestor rules | `dfTooltipSize`                                            | Ancestor selectors cannot reach a window appended to `body`; pass size explicitly instead.                                             |
| A custom class supplied through `tooltipClass`                | No custom-class input                                      | The old class name is application-defined and cannot be discovered from selectors alone; template TODOs retain that migration context. |
| `.tooltip.show`, `.tooltip.fade`                              | `.df-tooltip-window.df-show`, `.df-tooltip-window.df-fade` | Transition classes are managed by the new tooltip implementation.                                                                      |

### `tooltip.dynamic-content`

Dynamic tooltip content was moved to the new tooltip input without rewriting the expression.

Confirm the expression returns plain text. This includes pipes, function calls, ternaries, `async`, and object-literal
expressions passed to a pipe. `null` or `undefined` are valid when the tooltip should be hidden. If the expression can
return a `TemplateRef`, HTML structure, or interactive content, convert it manually to plain text or use a popover.

### `tooltip.template-content`

Template-based tooltip content was not migrated.

New `DfTooltip` supports text content only. Convert simple templates to string content when the rendered text is clear.
Use popover for rich markup or interactive content. Keep the `[human]` TODO when the conversion needs human
verification.

### `tooltip.custom-class`

The legacy `tooltipClass` attribute/input is not supported by the new tooltip API.

Known static size classes are migrated automatically when the tooltip itself is migrated. Other static or dynamic
`tooltipClass` bindings are removed by the deterministic migration. Inspect the old styling intent and replace it with
supported tooltip inputs or local design changes.

### `tooltip.custom-triggers`

Custom tooltip triggers are not supported by the new tooltip API. The deterministic migration removes trigger attributes
from migrated tooltips.

The new tooltip opens on hover, keyboard focus, and long press. Verify whether the old custom trigger behavior still
matters. Click or manual trigger behavior may need a popover or custom interaction. If the old trigger behavior is no
longer needed after inspecting usage, update the code and keep the `[human]` TODO for review.

### `tooltip.manual-trigger`

Manual tooltip trigger control was not migrated.

Replace programmatic `open()`, `close()`, `toggle()`, and `isOpen()` flows when the intent is clear and the new behavior
can be represented safely. Use popover or custom interaction if manual control is still required. Keep the `[human]`
TODO when human verification is needed.

### `tooltip.auto-close`

Legacy click `autoClose` behavior was not migrated.

This usually belongs with old click-trigger tooltips. Prefer popover or custom interaction if click persistence is
still required. Keep the `[human]` TODO for review.

### `tooltip.open-close-delay`

`dfOverflowTooltip` has no per-element delay inputs. The migration removes explicit delays from overflow tooltips
and flags them for review. Use `provideDfTooltipConfig` to set `openDelay` and `closeDelay` in the relevant scope.

### `tooltip.overflow`

`dfTooltipTruncate` was migrated to the `dfOverflowTooltip` directive.

Verify overflow detection still triggers correctly and that the rendered content matches the previous truncated text.

This TODO replaces `tooltip.review` on tooltips that were migrated to `dfOverflowTooltip`.

### `tooltip.overflow-content-reused`

The duplicated `dfOverflowTooltip` value (and its `i18n-` counterpart) was removed because it matched the
element's own rendered content, which `dfOverflowTooltip` shows by default when no explicit content is set.

Verify the tooltip still renders the intended text. If the deterministic migration left a duplicated
`dfOverflowTooltip`/`i18n-dfOverflowTooltip` value in place next to matching element content (this happens when
only one side carries an i18n marker, so the automatic removal was skipped to avoid silently dropping a translation),
decide manually whether to keep both, add the missing `i18n` marker to the host element and drop the tooltip content,
or keep them intentionally distinct.

### `tooltip.overflow-disabled`

Legacy `disableTooltip` is not supported by `dfOverflowTooltip` and was removed.

When used together with `dfTooltipTruncate`, `disableTooltip` was likely already a no-op: `dfTooltipTruncate` overwrote
`NgbTooltip.disableTooltip` on every change-detection cycle based on overflow detection. Removal should be safe in most
cases; verify only if the old expression was intended to control more than overflow-only visibility. If manual disabling
is still needed, consider a structural `*ngIf`/`@if` around the tooltip host or a popover instead.

### `tooltip.truncate`

`dfTooltipTruncate` depends on the legacy `NgbTooltip` directive and is removed by the deterministic migration.

This TODO only appears when the surrounding tooltip content was not migrated (for example template-based or
template-reference tooltips), so the deterministic migration could not automatically switch to `dfOverflowTooltip`.
Rebuild the behavior if the tooltip should only appear when text overflows. If always-on tooltip behavior is acceptable
or the overflow-only behavior is no longer needed, update the code and keep the `[human]` TODO for review.

### `tooltip.template-reference`

Template references such as `#tooltip="ngbTooltip"` were not migrated.

The new tooltip has no equivalent export or programmatic API. The deterministic migration may still remove independent
legacy attributes such as `tooltipClass` or `dfTooltipTruncate` on the same element. Keep the `[human]` TODO for
review.

### `tooltip.dynamic-placement`

Dynamic placement was migrated to `dfTooltipPlacement`.

Verify the expression only returns supported new placement values. Convert old `left` / `right` values to `start` /
`end`. Keep `auto`, `vertical`, and `horizontal` values when they are intentional.

### `tooltip.orphan-i18n`

An `i18n-ngbTooltip` marker existed without `ngbTooltip` or `[ngbTooltip]` on the same element.

The deterministic migration removes the orphan i18n marker and leaves a `[human]` TODO. Verify whether a tooltip was
intended on that element.

### `tooltip.legacy-import`

A legacy tooltip import remains after the deterministic migration.

The deterministic migration intentionally keeps legacy tooltip modules such as `NgbTooltipModule` and `DfTooltipModule`
so the AI-assisted or manual pass can verify whether shared module imports are still needed. Remove direct `NgbTooltip`
imports only after no legacy tooltip usages remain.

`DfTooltipTruncateDirective` is different: it should be removed when `dfTooltipTruncate` has been removed.

### `tooltip.indirect-component-imports`

The component needs `DfTooltip`, but its Angular `imports` metadata is not a simple array literal.

Inspect the referenced value or expression. Add `DfTooltip` to the actual imports list only when the shape is clear. If
the imports value is computed, shared, or otherwise ambiguous, preserve the TODO for human review.

The same applies when the component needs `DfOverflowTooltip` instead.

## Configuration Migration

Legacy `NgbTooltipConfig` is not supported anymore and is marked with `TODO(df-migration tooltip.config)` for human
review.

Do not migrate it automatically. Review the legacy defaults and decide whether they should become local tooltip inputs,
new `provideDfTooltipConfig()` usage, or application-specific cleanup.

## Validation

After AI-assisted tooltip migration:

1. Confirm no unexpected `ngbTooltip`, `NgbTooltip`, `DfTooltipModule`, `NgbTooltipModule`, or `dfTooltipTruncate`
   usages remain in app code.
2. Confirm dynamic `dfTooltip`/`dfOverflowTooltip` values are plain text.
3. Confirm dynamic `dfTooltipPlacement`/`dfOverflowTooltipPlacement` values use supported new placements.
4. Run the narrowest useful typecheck/build command for touched projects when the command is clear.
5. Run visual or e2e checks for dynamic content, truncation, custom trigger, and custom class cases when available.
