# Toggle Migration Guide

This guide is used by AI-assisted migration after the deterministic `migrate-toggle` schematic has run.

Use it together with the current working tree and git diff. The diff identifies safe automatic changes and
`TODO(df-migration toggle.*)` comments that require review.

## Legacy API

Legacy toggles are native checkbox inputs styled through Bootstrap and DF classes:

```html
<div class="form-check form-switch">
  <label class="form-check-label df-form-switch-name">
    Connection
    <div class="df-form-switch-container">
      <input class="form-check-input" [formField]="connectionForm" type="checkbox" />
      <span class="form-check-label">{{ connection() ? 'On' : 'Off' }}</span>
    </div>
  </label>
</div>
```

Consumer applications also use simpler input/label pairs, `[(ngModel)]`, reactive forms, native click or change handlers,
dynamic IDs, `prefixFor` / `prefixId`, custom classes, analytics attributes, and `form-switch-sm`.

## New API

Use `DfToggle` and `DfLabel`:

```ts
import { DfLabel } from '@design-factory/angular/form-field';
import { DfToggle } from '@design-factory/angular/toggle';
```

```html
<df-label [for]="connectionToggle">Connection</df-label>
<df-toggle #connectionToggle [formField]="connectionForm">{{ connection() ? 'On' : 'Off' }}</df-toggle>
```

`DfToggle` projects state text as `aria-describedby`; it is not the control's accessible name. Preserve an existing
visible purpose label and migrate it to a sibling `DfLabel` with `[for]`. Do not remove or replace an existing or
deterministically generated `DfLabel` with `aria-label`.

Use `aria-labelledby` only when an existing visible naming element cannot reasonably become `DfLabel`. Use a stable
`aria-label` only when the legacy control has no visible purpose label or already relies on an ARIA-only name. When the
only visible text changes with the value, such as `On` / `Off`, put that state text inside `DfToggle` and provide a stable
`aria-label` that names the setting. Do not use changing state text as the accessible name, and do not wrap `DfToggle` in
a native `<label>`.

The new component supports `[formField]`, `[formControl]`, `formControlName`, `[(ngModel)]`, and `[(checked)]`.
Do not combine `[formField]` with another forms API. `disabled` is written by either the attached form or the component
input, never both.

## Deterministic Schematic Changes

The deterministic pass migrates the nested deprecated portal pattern and standard `.form-check.form-switch` checkbox
inputs, with or without a label.

The nested pattern contains:

- a static `.form-check-label.df-form-switch-name` with plain text naming the setting;
- a `.df-form-switch-container` with exactly one `input.form-check-input[type="checkbox"]`;
- supported Angular form bindings, state bindings, IDs, names, and native change/click handlers;
- a static `.form-check-label` state span; and
- no wrapper, label, container, input, or state customization beyond the legacy classes.

A standard toggle contains:

- one `input.form-check-input[type="checkbox"]` and, optionally, one `label.form-check-label`;
- when present, any label content copied unchanged into `DfLabel`, including text, interpolation, translation, or markup;
- at most one of `[formField]`, `[formControl]`, `formControlName`, or `[(ngModel)]`;
- supported `checked` and `disabled` state, plus `required` when an Angular forms binding preserves its behavior;
- static `name`, or bound/interpolated `name` only when `NgModel` consumes it; and
- optionally, a native `(change)` handler.

For that pattern it:

- replaces a native label, when present, with a sibling `DfLabel` associated through a generated template reference,
  removing the old `id` / `for` pair; label-less toggles remain label-less and are marked for review;
- replaces the native input with `DfToggle`, preserving `[formField]`, static `disabled`, static `checked`, state content,
  standard Angular form bindings, `(click)` handlers, `(change)` handlers renamed to `(checkedChange)` without changing
  their expressions, extra static wrapper classes, and static parent `form-sm` / `form-lg` sizing;
- keeps wrappers that carry directives or bindings, removes only their legacy toggle classes, and renders `DfToggle` then
  `DfLabel` inside them;
- removes a sole legacy `.df-form-switch-container` inside a retained wrapper and transfers extra label classes to
  `DfLabel`;
- preserves a nested element that names the setting inside `DfLabel` and marks the inferred label/state split for human
  review;
- replaces a recognized conditional bulk-selection checkbox inside its existing `@if` block, preserving the surrounding
  actions and warning when the unsupported indeterminate state is removed;
- replaces the legacy input and label in place when the wrapper has extra content, preserving sibling control-flow blocks,
  badges, buttons, and other markup;
- adds `DfToggle`, and `DfLabel` when used, to the standalone component or declaring NgModule imports; and
- removes legacy primary classes. A legacy `df-switch-success` is converted to the new primary appearance and marked for
  human review.

Every other potential legacy toggle wrapper, including wrappers whose toggle classes are dynamic or which contain custom
attributes, receives a human-review TODO and remains unchanged by the deterministic pass. Wrappers using structural
directives such as `*ngIf` or `*ngFor` are never replaced deterministically because replacing the desugared host would drop
the directive.

## AI-assisted Migration

Resolve `toggle.unsupported-structure` only when the old and new behavior is clear:

1. Identify the setting's stable purpose label separately from its changing on/off state. Preserve an existing visible
   purpose label as `DfLabel [for]`; this is the default and preferred naming strategy. Never remove an existing or
   deterministically generated `DfLabel` merely because `aria-label` would also provide an accessible name.
2. Use `aria-labelledby` only when an existing visible naming element cannot reasonably become `DfLabel`. Use a stable
   `aria-label` only when no visible purpose label exists or when preserving an existing ARIA-only naming contract.
3. Put changing state text, such as `On` / `Off`, inside `DfToggle`. If that state text is the only visible text, add a
   stable `aria-label` that names the setting; do not use the changing state text as the accessible name.
4. Retain business bindings with the matching supported forms API.
5. Review migrated `(checkedChange)` handlers. Their expressions are copied unchanged from native `(change)`, but
   `checkedChange` emits a boolean rather than a native DOM event. Do not rewrite `click` handlers without reviewing their
   TypeScript.
6. Move `form-sm` / `form-lg` sizing to `size="sm"` / `size="lg"`. `form-switch-sm` and custom layout classes need
   manual visual review.
7. Preserve application-specific attributes, directives, IDs, `name`, analytics hooks, and custom classes only when
   their behavior on a host component is understood. `DfToggle` deliberately has no `name` input for native submission.
8. Keep `[human]` TODOs after an edit so a reviewer verifies form behavior, accessibility, and visual layout.
9. Preserve structural directives. When replacing a wrapper carrying `*ngIf` or `*ngFor`, move the directive to an
   appropriate wrapper such as `ng-container`; keep each generated toggle reference and its associated `DfLabel` in the
   same embedded view.

## TODO Codes

### `toggle.review`

The schematic migrated a recognized toggle. Verify the label names the setting, projected content describes state, the
toggle responds to pointer and keyboard interaction, and the layout remains correct. The generated `DfLabel` provides the
accessible name but, unlike a native label, clicking it does not activate `DfToggle`.

### `toggle.success-variant`

The legacy `df-switch-success` variant has no new equivalent. The schematic uses the primary appearance. Keep this
human-review TODO until the visual and semantic change is accepted.

### `toggle.nested-label-pattern`

The schematic preserved nested content as the setting label and treated the remaining nested container content as toggle
state. Verify that this inferred label/state split matches the intended behavior.

### `toggle.indeterminate-state`

The legacy checkbox used an indeterminate mixed state, which `DfToggle` does not support. The schematic removed that
binding. Verify that losing the mixed state is acceptable before removing this TODO.

### `toggle.unsupported-structure`

The legacy structure was preserved because a mechanical rewrite could lose form behavior, accessibility, attributes, or
layout. Follow the AI-assisted migration steps above.

### `toggle.indirect-component-imports`

The migrated component's `imports` metadata is indirect. Add `DfLabel` and `DfToggle` to the actual imports scope only
after resolving the referenced expression.

### `toggle.style`

The stylesheet still targets legacy toggle classes whose elements or structure may disappear. Review each marked
selector against the new `DfToggle` and `DfLabel` DOM and styling APIs. Do not mechanically rename selectors when their
target moved inside a component or no longer has a supported equivalent.

## Validation

After deterministic and AI-assisted migration:

1. Review every `TODO(df-migration toggle.*)` comment.
2. Confirm visible purpose labels remain visible and are associated through `DfLabel [for]`. Confirm every `DfToggle`
   has an accessible name and that changing state text is projected rather than used as the name. Treat an `aria-label`
   replacing a visible `DfLabel` as a migration error.
3. Verify forms use exactly one supported API and that `disabled` has one writer.
4. Test pointer, keyboard, and focus behavior, including disabled states.
5. Confirm `DfLabel` and `DfToggle` appear exactly once in every required standalone or NgModule scope.
