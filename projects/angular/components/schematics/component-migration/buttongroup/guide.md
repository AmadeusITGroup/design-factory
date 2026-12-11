# Button Group Migration Guide

This guide is used by AI-assisted migration after the deterministic `migrate-buttongroup` schematic has run.

Use it together with the user's current working tree and current git diff. The diff shows which safe changes were made
by the schematic and which `TODO(df-migration ...)` comments still need review.

## Migration Order

Button group migration is a second-pass container migration.

Button group migration expects child controls to be migrated first. Run `migrate-button` and `migrate-dropdown` before
`migrate-buttongroup` for best results.

Run `migrate-button` first so simple grouped buttons become `dfButton` or `dfIconButton`. Then run
`migrate-dropdown`, which removes resolved `button.dropdown-pattern` TODOs from successfully migrated toggles. Finally,
run `migrate-buttongroup` to replace the legacy `.btn-group` container with `<df-button-group>`.

If legacy or unsupported child buttons remain, it leaves the group unchanged and adds
`TODO(df-migration buttongroup.requires-button-migration)`.

If legacy dropdown children remain, it leaves the group unchanged and adds
`TODO(df-migration buttongroup.requires-dropdown-migration)`.

## Legacy API

Legacy button groups are Bootstrap class-based containers:

- `btn-group`
- `btn-group-vertical`
- `btn-group-sm`
- `btn-group-lg`

## New API

New button groups use the standalone `DfButtonGroup` export from `@design-factory/angular/buttongroup`:

```html
<df-button-group size="sm" appearance="outline" aria-label="Actions">
  <button dfButton>One</button>
  <button dfButton>Two</button>
</df-button-group>
```

Legacy `btn-check` radio toggle button groups use the standalone `DfRadioButtonGroup` and `DfRadioButton` exports from
`@design-factory/angular/buttongroup/radiobutton`:

```html
<df-radio-button-group formControlName="paymentMethod" size="sm" spaced aria-label="Payment method">
  <df-radio-button value="card">Credit card</df-radio-button>
  <df-radio-button value="paypal">PayPal</df-radio-button>
</df-radio-button-group>
```

## Deterministic Schematic Changes

The schematic can:

- convert a static `.btn-group` or `.btn-group-vertical` container to `<df-button-group>`;
- map `btn-group-sm` and `btn-group-lg` to `size`;
- infer `size` from already migrated child buttons when all children use the same static size;
- map `btn-group-vertical` to `orientation="vertical"`;
- remove a redundant static `role="group"`, which is set by `df-button-group`, while preserving bound or different
  roles;
- move uniform child button `appearance` and `size` inputs to the group;
- preserve mixed static solid/outline groups by using a solid group appearance when needed and keeping explicit outline
  overrides on individual buttons;
- migrate simple Angular `@if` and `@for` blocks when every branch directly contains migrated buttons or dropdown
  toggles;
- look through `ng-container` wrappers around migrated button children;
- accept already migrated dropdown toggle buttons (`[dfDropdownToggle]`) as group children;
- unwrap migrated dropdown wrappers only when they contain group classes and no other attributes, bindings, outputs,
  references, or i18n metadata, then move `<df-dropdown>` after `<df-button-group>` to match the documented composition;
- add `DfButtonGroup` to standalone component or NgModule imports;
- convert a flat `.btn-group` containing only `input.btn-check[type="radio"]` + adjacent `<label>` pairs, optionally
  wrapped in `@if`, `@switch`, `@for` (including `@empty`), or `ng-container`, to `<df-radio-button-group>` /
  `<df-radio-button>`, hoisting `formField`/`formControl`/`formControlName`/`[(ngModel)]` bindings or rewriting a
  uniform `[checked]`/`(change)`/`(click)` comparison to `[(value)]`, mapping `btn-group-sm`/`btn-group-lg` to `size`
  and `df-btn-group-spaced` to the bare `spaced` attribute, and still converting structurally (flagged for review)
  when no reactive value source exists;
- infer the migrated `<df-radio-button-group>` `appearance` from its legacy `<label class="btn btn-outline-*">`
  classes: `df-radio-button-group` defaults to `'solid'` (unlike `df-button-group`, which defaults to `'outline'`), so
  an explicit `appearance="outline"` is added when all recognized labels use the outline variant, while solid or mixed
  variants use the solid default;
- add `DfRadioButtonGroup` and `DfRadioButton` to standalone component or NgModule imports;
- add TODO comments for review, unresolved child button markup, dynamic classes, and unsupported structures;
- hoist a uniquely identified static `checked` option to the group's initial `value`, while leaving checked
  comparisons without a change/click write-back handler for manual review.

The schematic does not migrate legacy `.btn` children, legacy dropdowns, split buttons, checkbox `btn-check` groups,
toolbars, mixed child structures, unsupported child button inputs, or dynamic group class logic. It also does not
recognize `btn-check` radio groups whose children (after looking through `@if`/`@switch`/`@for`/`ng-container`) are not
a flat, alternating sequence of `input.btn-check[type="radio"]` and adjacent `<label>` elements — for example, a
non-button `@empty` block, mixed anchor and non-anchor content in the same branch, or an unsupported construct such as
`@defer`/`ng-template` — these fall back to `buttongroup.selection-pattern`.
Dropdown menus inside `@if` or `@for` blocks are not relocated outside their control-flow scope.

## TODO Codes

### `buttongroup.review`

The button group container was migrated automatically. Verify behavior and visual appearance.

Keep or remove this TODO based on review. If no behavior issue is found, remove it.

### `buttongroup.style`

The schematic found a CSS or SCSS selector that references legacy Bootstrap or Design Factory button-group classes.
These classes can also occur in selection controls, dropdown compositions, and toolbars that the button-group migration
intentionally leaves unchanged.

Human review only. AI must not investigate or change this TODO or any stylesheet. The mapping below is for manual
migration.

Component-specific mapping:

| Legacy selector                               | New selector or API                                 | Notes                                                                                               |
| --------------------------------------------- | --------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| `.btn-group`                                  | `df-button-group` / `.df-btn-group`                 | The legacy container is replaced by the new component when all children can be migrated safely.     |
| `.btn-group-vertical`                         | `orientation="vertical"` / `.df-btn-group-vertical` | Vertical orientation is component state rather than a legacy container class.                       |
| `.btn-group-sm`, `.btn-group-lg`              | `size="sm"`, `size="lg"`                            | Size is inherited by child buttons from the group.                                                  |
| `.btn-toolbar`                                | No direct replacement                               | Toolbars coordinate multiple groups and remain a human migration.                                   |
| `.btn-check` (radio) + `.df-btn-group-spaced` | `df-radio-button-group` / `spaced`                  | Recognized flat radio toggle groups are migrated; `df-btn-group-spaced` maps to the `spaced` input. |
| `.btn-check` (checkbox), `.btn-group-toggle`  | No direct replacement                               | Checkbox selection behavior is not provided by the Angular button-group component.                  |

### `buttongroup.requires-button-migration`

The group still contains legacy or unsupported button-like children.

If `migrate-button` has not run yet, run it and then rerun `migrate-buttongroup`. If unresolved children remain after
that, inspect their button TODOs and migrate them manually or with AI assistance before converting the container.

### `buttongroup.requires-dropdown-migration`

The group still contains legacy dropdown children, such as `ngbDropdown`, `ngbDropdownToggle`, `ngbDropdownMenu`,
`ngbDropdownItem`, or legacy dropdown classes.

Run `migrate-dropdown` and then rerun `migrate-buttongroup`. If dropdown TODOs remain after that, resolve the dropdown
structure first before converting the button group container. A group can have both `requires-button-migration` and
`requires-dropdown-migration` when it contains plain legacy buttons and legacy dropdowns.

### `buttongroup.dynamic-class`

Dynamic legacy classes were detected on the button group container itself.

This TODO is AI-resolvable when the expression is clear. Convert legacy size or orientation logic to `df-button-group`
inputs. Leave the TODO when the expression is ambiguous.

Child button dynamic classes are reported by `button.dynamic-class` or `button.dynamic-legacy-class`, not by this
button-group TODO.

### `buttongroup.mixed-children`

The group contains direct child structure that is not just migrated `dfButton`, `dfIconButton`, or migrated
`[dfDropdownToggle]` children. A migrated dropdown wrapper with attributes, bindings, outputs, references, i18n metadata,
or non-group classes is treated as mixed structure because unwrapping it could discard behavior or layout hooks.

Preserve this `[human]` TODO until a human verifies whether the group can be converted without changing layout or
interaction. This covers wrappers with custom classes, labels, text nodes, and other mixed child structures. Trivial
wrappers around one migrated dropdown toggle and one `<df-dropdown>` are handled by the deterministic pass. Simple
`@if`, `@for`, and `ng-container` structure is supported only when every rendered branch contains migrated controls
directly; `@empty` content, wrapper spans, labels, and custom layout elements remain mixed children.

### `buttongroup.unsupported-button-inputs`

An already migrated button uses inputs that `df-button-group` overrides or does not support safely, such as a non-primary
`variant`, bound visual inputs, `transparent`, or per-button `mirror`/`size` behavior.

Preserve this `[human]` TODO until the intended group-level and per-button visuals are confirmed. Do not convert the
container while doing so would silently force a primary variant or discard an effective input.

### `buttongroup.unsupported-structure`

The group was left in legacy markup because the deterministic schematic could not classify the structure more precisely.

This TODO can still be AI-resolvable after child button TODOs have been handled. If the group is now a simple
`.btn-group` or `.btn-group-vertical` container around already migrated `dfButton`, `dfIconButton`, or
`[dfDropdownToggle]` children, convert the container to `df-button-group` and remove only the legacy group classes:

- `btn-group-sm` -> `size="sm"`
- `btn-group-lg` -> `size="lg"`
- `btn-group-vertical` -> `orientation="vertical"`
- preserve non-legacy layout classes such as `d-flex`, `w-100`, `h-100`, `row`, `g-2`, `mt-*`, or `mb-*`
- preserve `role`, `aria-*`, `i18n-*`, test selectors, form attributes, and other behavior attributes
- keep child button inputs when they are intentionally per-button, including dynamic `[appearance]` bindings
- add the `DfButtonGroup` import from `@design-factory/angular/buttongroup`
- add or preserve `TODO(df-migration buttongroup.review)` on the migrated container

For example:

```html
<df-button-group size="sm" class="d-flex">
  <button dfButton variant="primary" [appearance]="selected ? 'solid' : 'outline'">One</button>
  <button dfButton variant="primary" [appearance]="!selected ? 'solid' : 'outline'">Two</button>
</df-button-group>
```

Preserve this `[human]` TODO when the group still contains legacy `.btn` children, legacy dropdown or split-button
behavior, `btn-check` selection markup, nested toolbars, mixed custom structure, or a visual mapping that is not clear.

This TODO is also used when moving a dropdown menu would cross an `@if` or `@for` boundary. Keep the group unchanged
until the menu and toggle can be composed without changing conditional rendering or template-variable scope.

### `buttongroup.selection-pattern`

The group contains `btn-check` checkbox markup, or a `btn-check` radio group whose structure was not recognized (for
example, mixed with plain buttons, missing an alternating input/label sequence, a non-button `@empty` block, or an
unsupported construct such as `@defer`/`ng-template`).

This is not handled by the current Angular `df-button-group` API. Preserve the `[human]` TODO.

### `buttongroup.toolbar`

The group is a Bootstrap `btn-toolbar`.

Toolbars often coordinate several nested groups and layout classes. Preserve the `[human]` TODO.

### `buttongroup.indirect-component-imports`

The component uses an indirect `imports` value that the schematic cannot edit safely.

Add `DfButtonGroup` from `@design-factory/angular/buttongroup` (or `DfRadioButtonGroup`/`DfRadioButton` from
`@design-factory/angular/buttongroup/radiobutton`, if the group is a radio button group) to that imports value after
verifying its shape, then remove the TODO.

### `buttongroup.radio-mixed-form-binding`

The `btn-check` radio group's items use mixed value-binding patterns (for example, one item uses `formControlName` and
another uses `[(ngModel)]`), or a `[checked]` comparison could not be rewritten to `[(value)]` safely.

Preserve this `[human]` TODO. Resolve the binding mismatch manually, then rerun `migrate-buttongroup` (or convert the
group by hand to `<df-radio-button-group>`/`<df-radio-button>`).

### `buttongroup.radio-no-form-binding`

The `btn-check` radio group was still converted to `<df-radio-button-group>`/`<df-radio-button>`, but no reactive value
source (`formField`/`formControl`/`formControlName`/`[(ngModel)]`/a `[checked]` comparison) was found to hoist onto the
group.

Preserve this `[human]` TODO until a group value binding is added manually.

### `buttongroup.radio-dynamic-name`

The `btn-check` radio group's items do not share one obvious static or bound `name`, so the group was left unmigrated.

This TODO is AI-resolvable when the intended grouping is clear from context. Hoist a uniform `name` (or `[name]`) onto
`<df-radio-button-group>`, drop the item-level `name` bindings, and convert the group. Leave the TODO when the
grouping is ambiguous.

### `buttongroup.radio-missing-label`

A migrated `<df-radio-button>` has no recognizable label content, because its anchor `<input class="btn-check">` had
no adjacent `<label>` in the legacy markup.

Preserve this `[human]` TODO until an accessible label is added.

## Validation

After AI-assisted button group migration:

1. Confirm migrated groups have accessible names.
2. Confirm dropdown menus moved after `df-button-group` still belong to the intended toggle, especially when the
   original dropdown wrapper was near control-flow syntax.
3. Confirm remaining `.btn-group`, `.btn-group-vertical`, `.btn-toolbar`, and `btn-check` usages are intentional.
4. Confirm migrated `<df-radio-button-group>` groups have a correct value binding (or an intentional
   `buttongroup.radio-no-form-binding` TODO), a consistent `name` where relevant, and that every `<df-radio-button>`
   has an accessible label.
5. Run the narrowest useful typecheck/build command for touched projects when the command is clear.
