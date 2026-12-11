# Radio Migration Guide

This guide is used by AI-assisted migration after the deterministic `migrate-radio` schematic has run.

Use it together with the user's current working tree and current git diff. The diff shows which safe changes were made
by the schematic and which `TODO(df-migration ...)` comments still need review.

## Legacy API

Legacy radios are Bootstrap form-check patterns built from `fieldset`, `legend`, `.form-check`, `.form-check-input`,
`.form-check-label`, and per-item form bindings such as `[formField]`, `[formControl]`, `formControlName`,
`[(ngModel)]`, or `[checked]` plus `(change)` / `(click)`.

## New API

New radios use standalone `DfRadioGroup` and `DfRadio` from `@design-factory/angular/radio`.

```html
<df-form-field>
  <df-label>Preference</df-label>
  <df-radio-group [formField]="form.preference">
    <df-radio value="option1">Option 1</df-radio>
    <df-radio value="option2">Option 2</df-radio>
  </df-radio-group>
  <df-error on="required">Please select one option.</df-error>
</df-form-field>
```

`DfRadioGroup` owns the group's form-value integration, so it supports `[formField]`, `[formControl]`,
`formControlName`, and `[(ngModel)]` directly. Individual `DfRadio` options do not have separate form bindings.

## Deterministic Schematic Changes

The schematic uses a bottom-up algorithm: it first locates every legacy radio anchor
(`input.form-check-input[type="radio"]`), resolves each anchor's label, groups anchors that share a binding channel
(`name`, `formControl`, `formControlName`, `[(ngModel)]`, `[checked]`/`(click)`/`(change)`), then climbs from each
group up the template tree to find or synthesize its container. It can:

- detect every legacy radio anchor regardless of extra classes/attributes/directives on the `<input>`;
- resolve each anchor's label from a following `<span class="form-check-label">` / `<label class="form-check-label">`
  sibling, from every sibling inside an enclosing `<label>` parent, or from a contiguous run of simple following
  sibling content; anchors with no resolvable label still convert (flagged `radio.missing-label`);
- convert every resolved anchor to `<df-radio>` with preserved `value`, `disabled`, and non-`form-check` classes -
  there is no "leave it as legacy markup" fallback purely because an anchor is unresolved or alone. Group-level
  mixed-binding and unsafe-name cases remain legacy markup for manual review;
- group anchors by shared binding channel (exact `(kind, value)` match only - `name="x"` does not group with
  `formControlName="x"`), then split a candidate group further wherever its members resolve to different containers;
- climb from each group's members through supported `@for`/`@if`/`@switch` blocks and `div`/`span` ancestors (removing
  `div.form-check` wrappers along the way), transparently through a single-caller `<ng-template>` to its call site,
  until it finds a `fieldset` / `role="radiogroup"` container, an ambiguous `<ng-template>` (the template remains in
  place and receives a nested group, flagged `radio.ambiguous-container`), or synthesizes a `<df-radio-group>` at
  the lowest common ancestor actually shared by the whole group when no such container exists;
- silently ignore (no edits, no TODO, not counted as a usage) any anchor whose climb passes through an
  `ngbAccordionHeader` element or a `.card` element before it reaches its container - that radio drives accordion
  panel expand/collapse or card selection, not a `df-radio-group`-worthy form control, regardless of what
  `role="radiogroup"` might exist further up (see the legacy `accordion-radio` and `cards-selectable` demos); a radio
  group merely nested somewhere inside a card/accordion elsewhere in the tree, without climbing through the
  header/card element itself, is unaffected;
- convert a recognized `fieldset` / `role="radiogroup"` wrapper with a `<legend>` to `<df-form-field>` /
  `<df-label>` (keeping their other attributes/classes and dropping `role="radiogroup"`), and a wrapper without a
  legend to `<df-radio-group>` itself (keeping its attributes minus `role="radiogroup"`);
- hoist uniform `[formField]`, `[formControl]`, `formControlName`, `[(ngModel)]`, and paired
  `[ngModel]`/`(ngModelChange)` bindings onto `df-radio-group`;
- convert a group with no reactive value source at all (`radio.no-form-binding`) to one unbound `<df-radio-group>`,
  hoisting a uniquely identified static `checked` option to the group's initial `value` when possible;
- leave `[checked]` comparisons without a change/click write-back handler for manual review instead of dropping their
  state;
- ignore legacy static per-item `name` values after verifying a uniform value binding, since `df-radio-group` owns the
  new grouping; bound or mixed names are still left for review;
- rewrite uniform `[checked]="model === option"` plus a `(change)` / `(click)` handler to the group `value` API, as
  long as the handler is the same expression shape across every item with only the value differing (the model may be
  written on either side of the comparison - e.g. a single anchor inside a `@for` such as
  `[checked]="index === selectedIndex()"` resolves `selectedIndex()` as the model, not the loop variable);
- map `form-sm` / `form-lg` on the recognized wrapper, or on its parent `<form>`, to `df-form-field size` when a
  legend causes that wrapper to become a form field;
- convert adjacent `.invalid-feedback` blocks to `<df-error on="required">` when a signal-form binding is hoisted;
- add standalone or NgModule imports for `DfRadioGroup`, `DfRadio`, `DfFormField`, `DfLabel`, and `DfError`;
- add TODO comments for review, mixed/missing bindings, dynamic names, missing labels, and ambiguous containers.

The deterministic pass leaves a group's legacy markup untouched only when its members share a grouping channel but
have genuinely incompatible value-binding kinds (`radio.mixed-form-binding`), or share a dynamic/bound `name` that
cannot be safely hoisted (`radio.dynamic-name`) - both would otherwise risk producing an incorrect binding.

## TODO Codes

### `radio.review`

The radio group was migrated automatically. Verify behavior, labeling, and visual appearance.

### `radio.style`

The schematic found legacy radio selectors in CSS or SCSS.

Human review only. Use this mapping when migrating styles manually:

| Legacy selector                                 | New selector or API          | Notes                                              |
| ----------------------------------------------- | ---------------------------- | -------------------------------------------------- |
| `.form-check`                                   | `df-radio-group`, `df-radio` | The structural wrapper becomes component markup.   |
| `.form-check-input`                             | `.df-radio-input`            | The native input is internal to `df-radio`.        |
| `.form-check-label`                             | `.df-radio-content`          | Projected content becomes the radio label content. |
| `.invalid-feedback` next to required radio sets | `df-error`                   | Error rendering moves inside `df-form-field`.      |

### `radio.missing-accessible-name`

A `<df-radio-group>` was synthesized without a `fieldset` / `legend` source for `df-label`.

Add an accessible name with `df-label`, `aria-label`, or `aria-labelledby`.

### `radio.mixed-form-binding`

Radio items used mixed binding kinds, different model expressions, or a checked write-back pattern that could not be
rewritten safely.

Review the group manually before converting it.

### `radio.no-form-binding`

The legacy radio group had no reactive value source to hoist.

The schematic still converts the options into one unbound `<df-radio-group>` because it cannot safely invent a form
binding. Add `[formField]`, `[formControl]`, `formControlName`, or `[(ngModel)]` manually if the group should be
controlled by a form.

### `radio.dynamic-name`

The legacy radio items do not share one obvious `name` binding.

Hoist a uniform `name` onto `df-radio-group` manually after verifying the intended grouping.

### `radio.missing-label`

An anchor had no resolvable label content from a recognized label sibling, an enclosing `<label>`, or simple following
sibling content.

Add a label so the option is accessible.

### `radio.ambiguous-container`

An `<ng-template>` holding a resolved radio group is referenced by more than one (or by no) `*ngTemplateOutlet` call
site, so its container could not be resolved unambiguously. The `<df-radio-group>` was kept nested inside the
`<ng-template>` itself.

Verify it produces the intended markup at every call site.

### `radio.indirect-component-imports`

The component uses an indirect Angular `imports` value that the schematic cannot edit safely.

Add every required migrated symbol to that imports value manually after verifying its shape, including the applicable
radio symbols (`DfRadio`, `DfRadioGroup`) and form-field symbols (`DfFormField`, `DfLabel`, `DfError`).

## Validation

After AI-assisted radio migration:

1. Confirm every migrated group still has the right accessible name.
2. Confirm required/error behavior still matches signal-form validation.
3. Confirm any rewritten `[checked]` migration still updates the intended model.
4. Confirm unsupported legacy radio structures remain visible through TODO comments; accordion-header and card-owned
   radios are intentionally ignored by this migration and produce no TODO.
5. Run `npm run -w projects/angular/components test:schematics` and the narrowest useful follow-up validation.
