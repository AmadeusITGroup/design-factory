# Checkbox Migration Guide

This guide is used by AI-assisted migration after the deterministic `migrate-checkbox` schematic has run.

Use it together with the current working tree and `git diff`. The schematic migrates only static structures whose
Angular forms and accessibility semantics remain clear. Resolve the remaining checkbox TODOs only after verifying the
application state model and the surrounding form layout.

## Legacy API

Legacy Bootstrap checkboxes use consumer-owned native markup:

```html
<div class="form-check">
  <input class="form-check-input" type="checkbox" id="updates" [checked]="updates" />
  <label class="form-check-label" for="updates">Receive updates</label>
</div>
```

Legacy compact checkbox groups use `btn-check` inputs inside Bootstrap `.btn-group` containers:

```html
<div class="btn-group" role="group" aria-label="Content types">
  <input class="btn-check" type="checkbox" id="images" formControlName="images" />
  <label class="btn btn-outline-primary" for="images">Images</label>
</div>
```

Applications may also group regular checkboxes in a `fieldset` with a `legend`, or implement select-all by manually
setting native `checked` and `indeterminate` properties.

## New API

Import the Angular checkbox APIs from `@design-factory/angular/checkbox` and form-field APIs from
`@design-factory/angular/form-field`:

```ts
import { DfCheckbox, DfCheckboxGroup } from '@design-factory/angular/checkbox';
import { DfCheckboxButton, DfCheckboxButtonGroup } from '@design-factory/angular/buttongroup/checkbox';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
```

```html
<df-form-field>
  <df-checkbox [checked]="updates" (checkedChange)="updates = $event">Receive updates</df-checkbox>
</df-form-field>

<df-checkbox-button-group appearance="outline" aria-label="Content types">
  <df-checkbox-button formControlName="images">Images</df-checkbox-button>
</df-checkbox-button-group>
```

Use `df-checkbox-group` only for a semantically labelled group, aggregate validation, or select-all coordination. Put
it inside `df-form-field`, place `df-label` directly before it, and project direct `df-checkbox` children. Project
`df-checkbox-group-parent` before the children for select-all behavior.

## Deterministic Schematic Changes

The schematic safely migrates:

- a static `.form-check` containing exactly one native `input.form-check-input[type=checkbox]` and its matching
  `label.form-check-label` into `df-form-field` with `df-checkbox`. The label is matched by `id`/`for` (or
  `prefixId`/`prefixFor`) association, so it need not be the input's immediate sibling; a `.form-check` may also
  contain extra non-interactive siblings (a tooltip trigger or decorative `span`/`i`/`small`/`em`/`strong`/`sup`/`sub`
  carrying no bindings, event listeners, or template reference), which are preserved in place inside the generated
  `df-form-field`. Any interactive or unrecognised extra sibling (a `button`, another control, a bound/`(click)`
  element) keeps the whole block as legacy markup for review;
- a static `fieldset` with a leading `legend` and only compatible `.form-check` children into `df-form-field`,
  `df-label`, and `df-checkbox-group`;
- a static `.btn-group` or `.btn-group-vertical` made solely of matching `input.btn-check[type=checkbox]` and
  Bootstrap primary or outline-primary labels into `df-checkbox-button-group` and `df-checkbox-button`;
- `btn-group-sm`, `btn-group-lg`, `btn-group-vertical`, `df-btn-group-spaced`, and static accessible-name attributes
  on compatible button groups;
- compatible `id`, checked, disabled, required, indeterminate, ARIA, Reactive Forms (including `formControlName` and
  `[formControlName]`), and Signal Forms bindings, provided a Reactive or Signal Forms binding does not also have an
  explicit `checked` or `ngModel` state binding;
- static label `i18n` metadata and input `i18n-aria-label` metadata, retaining explicit translation message IDs on the
  generated `df-checkbox` or `df-checkbox-button`;
- static and bound wrapper attributes, event listeners, template references, structural directives such as `*ngIf`,
  and non-Bootstrap layout classes on the generated `df-form-field` or `df-checkbox-button-group`;
- isolated `[ngModel]` bindings, with an optional `(ngModelChange)` handler or `[(ngModel)]` sugar (and optionally
  `[ngModelOptions]="{ standalone: true }"`, which is dropped), by mapping them to
  the boolean `checked` / `checkedChange` API; and
- matching Reef `prefixId` / `prefixFor` pairs, by setting the Angular checkbox `[id]` through
  `PrefixConfigService.prefixId(...)`;
- standalone or declaring-NgModule imports; and
- stylesheet review TODOs for legacy checkbox selectors.

The schematic deliberately does not retain native `name`, `type`, Bootstrap classes, label `for`, or native `(change)`.
It moves static label `i18n` metadata to the component containing the projected label content. It converts an isolated
`[ngModel]` binding with an optional `(ngModelChange)` handler or `[(ngModel)]` sugar to `checked` /
`checkedChange`, and converts a native `(change)` handler only when it has no `$event` reference or reads only `$event.target.checked` /
`$event.currentTarget.checked`. `DfCheckbox` owns its internal native input and uses `checked`/`checkedChange` or
Angular forms.

For matching `prefixId` / `prefixFor` pairs in Reef templates, the schematic imports `PrefixConfigService` from
`@reef/core`, injects a protected `prefixConfigService` field on the component, and generates
`[id]="prefixConfigService.prefixId(...)"`. It removes `prefixFor` because `df-checkbox` owns the internal
input-to-label association. This Reef-specific integration is emitted only when a compatible prefix pair is migrated.

## TODO Codes

### `checkbox.review`

A supported legacy checkbox pattern was converted automatically. Verify checked state, form integration, event
behavior, visible spacing, disabled/required behavior, and the accessible name/description. This TODO is intentionally
not marked `[human]`, so it provides a bounded AI-review target. Remove it only after the migrated surface is correct.

### `checkbox.unsupported-structure`

The legacy markup has unsupported children, attributes, bindings, label ownership, or button variants. Keep the
existing behavior while rewriting it using the current Angular API. Do not guess at complex DOM or event behavior.

This `[human]` TODO is always paired with a companion `checkbox.unsupported-reason` comment immediately below it.

### `checkbox.unsupported-reason`

A companion diagnostic emitted directly after every `checkbox.unsupported-structure` TODO. It is intentionally not
marked `[human]`: it lists the specific legacy triggers that stopped the deterministic schematic (for example an
unsupported binding, a non-boolean `(change)` handler, a native `(click)` listener, an `[attr.id]` id, competing
form-control and checked state, a non-isolated `ngModel`, a template reference, a mismatched label association, or an
unsupported host element), so the AI-assisted step can attempt the migration with full context instead of a generic
message. Naming a trigger does not authorize an unsafe conversion — in particular, native `(click)` handlers still
require human review and must not be converted to `checkedChange`. If the AI step successfully migrates the checkbox to
`df-form-field` + `df-checkbox` (or `df-checkbox-button-group` + `df-checkbox-button`), it must remove BOTH this
comment and the paired `checkbox.unsupported-structure` comment. If it cannot safely migrate, leave both comments in
place for human review.

### `checkbox.select-all`

The markup appears to implement select-all or indeterminate state. Convert it to:

```html
<df-checkbox-group>
  <df-checkbox-group-parent>Select all</df-checkbox-group-parent>
  <df-checkbox>Option</df-checkbox>
</df-checkbox-group>
```

Move the existing option state to child `checked` models, Reactive Form controls, or Signal Form fields. Do not bind a
single `[formControl]` to `df-checkbox-group`; use `formGroupName` for a validated nested Reactive FormGroup or
`[formField]` for a Signal Forms object.

### `checkbox.dynamic-class`

A `.form-check` class is bound dynamically. Inspect every class state. Convert static layout classes only when they
remain meaningful; retain application-specific layout classes on an appropriate wrapper. Do not bind Bootstrap
checkbox state classes to the Angular components.

### `checkbox.style`

Human review only. The schematic found a stylesheet selector targeting legacy checkbox markup. Do not automatically
rewrite stylesheet rules. Typical mappings are:

| Legacy selector     | Angular target                            |
| ------------------- | ----------------------------------------- |
| `.form-check`       | `df-form-field` or a local layout wrapper |
| `.form-check-input` | `df-checkbox` / `.df-checkbox-input`      |
| `.form-check-label` | `df-checkbox` / `.df-checkbox-content`    |
| `.btn-check`        | `df-checkbox-button`                      |

Preserve the `[human]` TODO until visual review is complete.

### `checkbox.indirect-component-imports`

The component or NgModule imports use an indirect expression. Add the required Design Factory symbols to the actual
scope only after locating and verifying the referenced imports array.

## Resolving `checkbox.unsupported-reason`

Each `checkbox.unsupported-reason` note lists the exact legacy triggers that stopped the deterministic pass. Resolving
one **may include a bounded component-code change** (for example changing a `(change)` handler's signature from
`(event: Event)` to `(checked: boolean)` and dropping its `$event.target.checked` read) — that is in scope and expected
when the change is local to the migrated component and mechanical. Before deciding a case, **read the component's
sibling `.ts` file** (same basename as the template): the "Verify" column below asks about handler bodies, `name`
usage, and enclosing forms, and you cannot judge those from the template alone. When you migrate a case, remove BOTH the
`checkbox.unsupported-structure` and the paired `checkbox.unsupported-reason` comment. When you cannot make it safe,
leave the markup and both comments untouched. Work each reason with this checklist:

| Reason contains                                                              | Do                                                                                                                                                                                                                                                                    | Verify before migrating                                                                                                                                                                                                      | Otherwise                                                                                                         |
| ---------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `native (change) handler reads the Event object`                             | Migrate to `df-form-field` + `df-checkbox`; map `(change)` → `(checkedChange)` and refactor the handler to take a `boolean` (drop the `$event.target.checked` read), or drop the handler if a form binding already tracks the value                                   | the handler is defined in this component, is only called from this checkbox, and reads nothing from `$event` except `.checked`                                                                                               | leave as a miss                                                                                                   |
| `input has more than one event listener` (`[(ngModel)]` + native `(change)`) | Migrate to `df-form-field` + `df-checkbox`; reconcile the two listeners onto one channel — keep the value as `[(checked)]` (or a form binding) and fold the `(change)` side-effect into `(checkedChange)`, refactoring its handler to a `boolean` if it read `$event` | `df-checkbox.checked` is a `model()` that updates before `checkedChange` emits, so `[(checked)]` + `(checkedChange)` preserves the old `[(ngModel)]` → `(change)` ordering; the two listeners are expressible as one channel | leave as a miss: the two listeners do genuinely different things, or `(change)` reads other `Event` fields        |
| `named ngModel registers a control into an enclosing template-driven NgForm` | Drop `name`, migrate `[ngModel]`/`[(ngModel)]` → `[checked]`/`[(checked)]`                                                                                                                                                                                            | there is **no** enclosing `<form>`/`ngForm`/`[ngForm]` ancestor in this template                                                                                                                                             | leave as a miss (move to Reactive/Signal Forms is a human decision)                                               |
| `unsupported event "(click)"`                                                | —                                                                                                                                                                                                                                                                     | —                                                                                                                                                                                                                            | always leave as a miss: click timing/propagation is not equivalent to `checkedChange`                             |
| `input has a template reference (#ref)`                                      | —                                                                                                                                                                                                                                                                     | —                                                                                                                                                                                                                            | leave as a miss: `df-checkbox` owns the internal input, so the `#ref` cannot be reproduced                        |
| `competing form-control and checked/ngModel state bindings`                  | —                                                                                                                                                                                                                                                                     | —                                                                                                                                                                                                                            | leave as a miss: the intended source of truth is ambiguous                                                        |
| `unsupported binding "[value]"`                                              | —                                                                                                                                                                                                                                                                     | —                                                                                                                                                                                                                            | leave as a miss: `df-checkbox` is boolean-only; a value/multi-select group needs `df-checkbox-group` (a redesign) |
| `label "for"/"prefixFor" does not match`                                     | Fix only if the mismatch is an obvious typo you can confirm; otherwise leave                                                                                                                                                                                          | the two identifiers were meant to match                                                                                                                                                                                      | leave as a miss                                                                                                   |
| `expected exactly one input … / missing input … / label has …` (structural)  | Migrate only if you can identify exactly one checkbox input and its one matching label (by `id`/`for` or `prefixId`/`prefixFor`) and re-host any extra non-interactive sibling verbatim                                                                               | the label association is unambiguous and no interactive sibling is involved                                                                                                                                                  | leave as a miss                                                                                                   |
| `button group … (btn-check)` / `type="radio"`                                | —                                                                                                                                                                                                                                                                     | —                                                                                                                                                                                                                            | leave as a miss: radios are not checkboxes; they belong to the radio migration                                    |

Never widen a reason's scope: naming a trigger authorizes only the safe resolution above, never an unsafe one (in
particular, never convert a native `(click)` to `checkedChange`).

### Worked examples for the migratable rows

**Non-boolean `(change)` handler** — refactor the handler signature, not just the template:

```html
<!-- before -->
<div class="form-check">
  <input class="form-check-input" type="checkbox" id="it" [checked]="itFares" (change)="onItFares($event)" />
  <label class="form-check-label" for="it">IT PTC</label>
</div>
```

```html
<!-- after -->
<df-form-field>
  <df-checkbox id="it" [checked]="itFares" (checkedChange)="onItFares($event)">IT PTC</df-checkbox>
</df-form-field>
```

```ts
// before → after (component .ts)
onItFares(event: Event) { this.itFares = (event.target as HTMLInputElement).checked; }
onItFares(checked: boolean) { this.itFares = checked; }
```

**Multi-listener (`[(ngModel)]` + native `(change)`)** — collapse onto one `[(checked)]` channel:

```html
<!-- before -->
<div class="form-check">
  <input class="form-check-input" type="checkbox" id="opt" [(ngModel)]="opt" (change)="onOptChange()" />
  <label class="form-check-label" for="opt">Option</label>
</div>
<!-- after: (checkedChange) fires after checked is set, so onOptChange() sees the new value -->
<df-form-field>
  <df-checkbox id="opt" [(checked)]="opt" (checkedChange)="onOptChange()">Option</df-checkbox>
</df-form-field>
```

**Named `ngModel` with no enclosing form** — the `name` is inert, so drop it:

```html
<!-- before (no <form>/ngForm ancestor anywhere above this element) -->
<div class="form-check">
  <input class="form-check-input" type="checkbox" id="tac" name="tac" [(ngModel)]="tac" />
  <label class="form-check-label" for="tac">Accept terms</label>
</div>
<!-- after -->
<df-form-field>
  <df-checkbox id="tac" [(checked)]="tac">Accept terms</df-checkbox>
</df-form-field>
```

## Manual Review Rules

- The schematic maps an isolated `[ngModel]` binding with an optional `(ngModelChange)` handler, including
  `[(ngModel)]` sugar, to the equivalent `checked` / `checkedChange` API. It also accepts
  `[ngModelOptions]="{ standalone: true }"` alongside such an isolated `ngModel` and simply drops it: `df-checkbox`
  is not an `ngModel` host, so it never registers into a parent `NgForm` and the `standalone` flag is already the
  Angular default. Leave `ngModel` bindings with `name`, any other `ngModelOptions` (notably `updateOn`, which has no
  deferred-commit equivalent on the Angular control), template references, or Reactive or Signal Form bindings for
  human review; do not introduce `ngModel` on an Angular checkbox.
- Map native `(change)` handlers deliberately: `checkedChange` emits a boolean, whereas native change handlers receive
  an event object. Leave native `(click)` handlers unchanged for human review; click timing, propagation, and event
  semantics are not equivalent to `checkedChange`.
- Preserve `indeterminate` with the component input, but derive select-all state through `df-checkbox-group` when the
  group owns it.
- Do not add `readonly`; Angular checkboxes intentionally have no readonly mode.
- Do not wrap `df-checkbox-button-group` in `df-form-field`. Give the button group an explicit `aria-label` or
  `aria-labelledby` instead.
- Leave non-Angular HTML strings, email templates, and arbitrary TypeScript strings unchanged.

## Validation

1. Review every `TODO(df-migration checkbox.*)` comment.
2. Search Angular templates for remaining `.form-check`, `.form-check-input`, `.form-check-label`, and `.btn-check`.
3. Verify migrated Reactive Forms, Signal Forms, initial state, disabled state, and validation feedback.
4. Verify every group has an accessible name.
5. Review legacy stylesheet TODOs manually.
6. Run the application typecheck/build and focused UI or accessibility tests.
