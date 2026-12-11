# Alert Migration Guide

This guide is used by AI-assisted migration after the deterministic `migrate-alert` schematic has run.

Use it together with the user's current working tree and current git diff. The diff shows which safe changes were made
by the schematic and which `TODO(df-migration ...)` comments still need review.

## Legacy API

Legacy alerts are based on `ngb-alert` / `NgbAlert` from `@ng-bootstrap/ng-bootstrap/alert` or
`@ng-bootstrap/ng-bootstrap`, often combined with legacy Design Factory helpers:

- `DfAlertModule`
- `NgbAlertConfig`
- `dfInsertAlertIcon`
- `DfInsertIconDirective`
- `df-alert-sm`
- `df-alert-lg`
- `df-page-alert`
- `df-card-alert`
- `df-superheader`
- `df-alert-collapse-main-text`
- `df-alert-collapsed-text`

Legacy collapsible alerts often use `NgbCollapse`, local collapsed state, and custom toggle buttons.

## New API

New alerts use standalone exports from `@design-factory/angular/alert`:

```ts
import { DfAlert, DfAlertDetails, DfAlertTitle, provideDfAlertConfig } from '@design-factory/angular/alert';
```

Common template forms:

```html
<df-alert type="warning" dismissible (closed)="onClosed()">Alert content</df-alert>

<df-alert expandable>
  <df-alert-title>Alert title</df-alert-title>
  <df-alert-details>Additional details</df-alert-details>
</df-alert>
```

Supported alert types are `success`, `info`, `warning`, `danger`, and `tip`.

Supported alert inputs and outputs include `type`, `appearance`, `size`, `animated`, `dismissible`, `expandable`,
`expanded`, and `(closed)`.

Alerts are not dismissible by default. Add the bare `dismissible` input when the user should be able to close the alert.

## Deterministic Schematic Changes

The schematic handles these changes when the syntax is local and unambiguous:

- `ngb-alert` -> `df-alert`
- `dfInsertAlertIcon` removal
- `[animation]` / `animation` -> `[animated]` / `animated`
- `(close)` -> `(closed)`
- legacy dismissibility mapped to the new opt-in default
- static `df-alert-sm` / `df-alert-lg` -> `size`
- static page/card alert classes -> `appearance="banner"` where supported
- unsupported static alert types normalized to a supported value
- `#alert="ngbAlert"` export removal
- `NgbAlert` and `NgbAlertModule` import cleanup where safe
- `NgbAlert` type references changed to `DfAlert`
- TODO comments for cases that need review or AI/manual migration

Do not repeat these changes unless the schematic missed a local occurrence.

Legacy `ngb-alert` was dismissible by default. The schematic preserves that behavior using these mappings:

| Legacy markup                       | New markup                |
| ----------------------------------- | ------------------------- |
| no `dismissible` input              | `dismissible`             |
| `dismissible` or dismissible `true` | `dismissible`             |
| dismissible `false`                 | no `dismissible` input    |
| `[dismissible]="expression"`        | preserved dynamic binding |

## TODO Codes

TODO comments may include `[human]`.

Verify every TODO and remove it only when the underlying issue is actually resolved. Preserve `[human]` TODO comments
unchanged so a human can review them after the AI-assisted pass. `[human]` does not forbid AI-assisted edits around the
comment when the intent is clear; it means the final result must remain visible for human verification.

### `alert.review`

The alert was migrated automatically. Verify behavior and visual appearance.

Pay special attention to vertical spacing. Legacy `ngb-alert` inherited Bootstrap's default bottom margin, which was
equivalent to `mb-5` / `var(--df-spacing-5)`. New `df-alert` does not set outer spacing; spacing belongs to the
surrounding layout or the alert host.

The deterministic schematic restores that spacing with `mb-5` for normal inline/content alerts when it can prove the
alert has no bottom-margin utility, no dynamic class binding, and is not a legacy page/card banner alert.

When reviewing spacing:

- Keep deterministic `mb-5` when the migrated alert is a normal inline/content alert and the old `ngb-alert` bottom
  margin should still separate it from the following content.
- Add `mb-5` or equivalent layout spacing when the schematic could not do so automatically and the next element now
  sits too close to the alert.
- Do not add margin when the alert already has explicit margin classes such as `mb-*`, `my-*`, `m-*`, responsive margin
  variants, or app-specific spacing classes.
- Do not add margin to banner alerts, page-level alerts, card-edge alerts, or alerts intentionally flush with a
  container edge.
- Be careful in flex rows, modal footers, toolbars, inline status areas, and compact card headers; these often need
  local layout-specific spacing rather than `mb-5`.
- If the surrounding layout is ambiguous, leave the spacing unchanged and add a specific human TODO immediately above
  the alert:

```html
<!-- TODO(df-migration alert.spacing-review): [human] Legacy ngb-alert had default bottom margin. Verify whether this migrated df-alert needs app/layout spacing. -->
```

After adding `alert.spacing-review`, remove `alert.review` only if all other review concerns for that alert are
resolved.

Keep or remove this TODO based on review. If no behavior issue is found, remove it.

### `alert.style`

The schematic found a CSS or SCSS selector that references legacy alert elements, classes, or Angular attributes. Some
Bootstrap alert classes can also be used by markup that is not an Angular alert.

Human review only. AI must not investigate or change this TODO or any stylesheet. The mapping below is for manual
migration.

Component-specific mapping:

| Legacy selector                                                                    | New selector or API                         | Notes                                                                                                                                     |
| ---------------------------------------------------------------------------------- | ------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `ngb-alert`                                                                        | `df-alert`                                  | This maps the Angular component host. Outer layout and spacing styles normally remain on this host.                                       |
| `.alert`                                                                           | `.df-alert`                                 | The new visual alert is an inner element rendered by `df-alert`, not a class on the component host.                                       |
| `.alert-success`, `.alert-info`, `.alert-warning`                                  | `.df-alert-success`, `.df-alert-info`, etc. | New alert type classes are applied to the inner `.df-alert`; supported types are `success`, `info`, `warning`, `danger`, and `tip`.       |
| `.alert-primary`, `.alert-neutral`, `.alert-chromatic1`, `.alert-chromatic2`, etc. | `type` / supported `.df-alert-{type}`       | Unsupported legacy alert types must be normalized to a supported alert type.                                                              |
| `.alert-dismissible`                                                               | `.df-alert-dismissible` / `dismissible`     | Prefer the `dismissible` input for component behavior.                                                                                    |
| `.alert .btn-close`                                                                | `.df-alert .df-alert-close-button`          | The new close control is a DF icon button. Bare `.btn-close` is not treated as alert-specific because modals and other components use it. |
| `.alert-heading`                                                                   | `.df-alert-title`                           | Prefer `<df-alert-title>` for title structure.                                                                                            |
| `.alert-link`                                                                      | No alert-specific replacement               | Links use their normal DF/link styling unless the application still needs a local alert-specific rule.                                    |
| `[dfInsertAlertIcon]`, `.df-insert-icon`                                           | `.df-alert-icon`                            | The icon is rendered by `df-alert`; the legacy icon directive is removed.                                                                 |
| `.df-alert-sm`, `.df-alert-lg`                                                     | `size="sm"`, `size="lg"`                    | New size classes are applied to the inner alert by the `size` input.                                                                      |
| `.df-page-alert`, `.df-card-alert`                                                 | `appearance="banner"` / `.df-alert-banner`  | Banner chrome is supported, but legacy fixed page positioning and offsets have no component-level replacement.                            |
| `.df-superheader ... .df-page-alert`                                               | Application layout                          | Superheader/top-navigation positioning must be owned by the consuming application.                                                        |
| `.df-alert-collapse-main-text`                                                     | `.df-alert-title`, `.df-alert-actions`      | The new expandable structure separates title content and generated actions.                                                               |
| `.df-alert-collapsed-text`                                                         | `.df-alert-details`                         | Prefer `<df-alert-details>` and the `expandable` / `expanded` APIs.                                                                       |
| `.alert.fade`, `.alert.show`                                                       | `.df-alert.df-fade`, `.df-alert.df-show`    | Transition classes are managed by the new alert implementation.                                                                           |

### `alert.spacing-review`

This TODO may be added during AI-assisted review when the old Bootstrap bottom margin might matter but the surrounding
layout is not clear enough to update automatically.

Keep this TODO for human review. A human should either add the correct layout spacing or confirm the migrated alert is
intentionally flush with the surrounding content.

### `alert.dynamic-class`

The alert has dynamic classes such as `[class]`, `[ngClass]`, or dynamic class bindings.

Inspect the bound expression. If it can still produce legacy alert classes, convert the logic to new alert inputs such
as `size`, `appearance`, or local component state. If the expression is unrelated to alert styling, leave it unchanged
and remove the TODO.

### `alert.dynamic-legacy-class`

The alert has an explicit dynamic legacy class binding, for example `[class.df-alert-sm]`.

Convert it to the corresponding new input logic when possible:

- `df-alert-sm` -> `size="sm"` or `[size]="condition ? 'sm' : 'md'"`
- `df-alert-lg` -> `size="lg"` or `[size]="condition ? 'lg' : 'md'"`
- `df-page-alert` / `df-card-alert` -> `appearance="banner"` or equivalent conditional expression

Preserve unrelated class logic.

### `alert.page-level-layout`

The alert used legacy `df-page-alert`, either statically or through `[class.df-page-alert]`.

This TODO is marked `[human]` because the correct fix depends on the application shell and route layout.

The schematic can map the visual banner treatment to `appearance="banner"`, but it does not migrate the legacy fixed
positioning, top offset, or superheader-aware placement. New alerts should be positioned by the consuming application
layout.

Review the surrounding layout before removing this TODO:

- If this is a global or page-level notification, prefer moving it into an app-owned alert/banner slot directly below
  the top navigation or superheader.
- If it must remain in the routed component, add app-owned positioning and offset styles in that app.
- If the alert should now be inline content, keep the migrated `df-alert appearance="banner"` and remove the TODO after
  confirming the behavior.

### `alert.dynamic-type`

The alert keeps a dynamic `[type]` binding.

Confirm the expression only returns `success`, `info`, `warning`, `danger`, or `tip`. If it can return Bootstrap-only
values such as `primary`, `secondary`, `light`, or `dark`, normalize them in TypeScript or template logic.

### `alert.collapsible-pattern`

Legacy collapsible markup was detected and not structurally migrated.

Prefer the new expandable alert structure:

```html
<df-alert expandable [(expanded)]="expanded">
  <df-alert-title>Title content</df-alert-title>
  <df-alert-details>Details content</df-alert-details>
</df-alert>
```

When migrating:

- move main text into `df-alert-title`;
- move collapsed details into `df-alert-details`;
- remove custom collapse toggle markup when the new alert provides it;
- remove unused `NgbCollapse` imports and state helpers only after confirming they are not used elsewhere;
- preserve dismissible behavior, alert type, handlers, and projected content.

### `alert.programmatic-close`

Legacy `close()` returned an Observable; new `close()` returns `Promise<void>`.

Convert:

```ts
alert.close().subscribe(() => {
  this.closed = true;
});
```

to one of:

```ts
void alert.close().then(() => {
  this.closed = true;
});
```

or, inside an async function:

```ts
await alert.close();
this.closed = true;
```

Do not make surrounding functions `async` if that changes a public API or call contract without checking usages.

### `alert.legacy-module-import`

A legacy alert module import remains after the deterministic migration.

This TODO is emitted for legacy alert-specific modules such as `DfAlertModule` or `NgbAlertModule`. Check whether the
module is still needed for other legacy components before removing it.

Broad `NgbModule` imports are not flagged by this TODO. Treat them as separate manual cleanup and remove them only when
the module no longer needs them for remaining ng-bootstrap APIs.

### `alert.indirect-component-imports`

The component needs `DfAlert`, but its Angular `imports` metadata is not a simple array literal.

Inspect the referenced value or expression. Add `DfAlert` to the actual imports list only when the shape is clear. If the
imports value is computed, shared, or otherwise ambiguous, preserve the TODO for human review.

## Configuration Migration

Legacy `NgbAlertConfig` is not supported anymore and is marked with `TODO(df-migration alert.config)` for human review.

Do not migrate it automatically. Review the legacy defaults and decide whether they should become local alert inputs,
new `provideDfAlertConfig()` usage, or application-specific cleanup.

The deterministic schematic assumes the standard legacy default of `dismissible: true`. If `NgbAlertConfig` changed
that default, audit the generated `dismissible` inputs and remove them from alerts that should remain fixed.

## Validation

After AI-assisted alert migration:

1. Confirm no unexpected `ngb-alert`, `NgbAlert`, or `NgbAlertModule` usages remain.
2. Run the narrowest useful typecheck/build command for touched projects when the command is clear.
3. Run visual or e2e checks for collapsible, page/banner, card, size, or dynamic type changes when available.
4. Ask the user before running broad or expensive validation commands if the right command is unclear.
