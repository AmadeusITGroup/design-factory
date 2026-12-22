---
order: 2
---

# Basic usage

A select component lets users choose from a predefined set of options. Use `DfSelect` for one value (`T | null`) and
`DfMultiSelect` for multiple values (`T[]`). For searchable choices, use [Autocomplete](/components/autocomplete)
instead.

Import the controls from `@design-factory/angular/select` and `DfFormField` and `DfLabel` from
`@design-factory/angular/form-field` to provide a visible label. Both controls accept options in the same ways:
bind an array to `[options]` or declare `df-option` elements in the template. Do not combine the two sources,
even with an empty array.

## Primitive array

Use an array of primitives when the values can also serve as labels. Each label is `String(value)`, but the
selection retains the original value and type. For example, with `quantity = signal<number | null>(null)`:

```angular-html
<df-form-field>
  <df-label>Quantity</df-label>
  <df-select [options]="[1, 2, 3]" [(value)]="quantity" placeholder="Select a quantity" />
</df-form-field>
```

## Options with a label and value

Use `{ label, value }` objects when the display text differs from the value your application stores. Values must be
unique and cannot be `null` or `undefined`. In this example, the user sees **Paris**, but the model stores `'paris'`.
The same options array works for single and multiple select.

<df-demo-select-basic-wrapped layout="compact" />

## Options declared in the template

Import `DfOption` from `@design-factory/angular/select` for options written directly in the template.
The option's text becomes its label unless you supply a `label`. Use `[value]` for non-string values.
This example binds to `city = signal<string | null>(null)`:

```angular-html
<df-form-field>
  <df-label>City</df-label>
  <df-select [(value)]="city" placeholder="Select a city">
    <df-option value="paris">Paris</df-option>
    <df-option value="nice">Nice</df-option>
  </df-select>
</df-form-field>
```

# Display templates

Open **Flight extras** to see prices in the popup and names in the tags. Select an extra to update the total.

<df-demo-select-templates-wrapped layout="compact" />

Import the directives from `@design-factory/angular/select` and apply them to `ng-template` elements inside
`df-select` or `df-multi-select`.

| Template         | Import                   | What it renders                             |
| ---------------- | ------------------------ | ------------------------------------------- |
| `dfSelectHeader` | `DfSelectHeaderTemplate` | Fixed content above the options             |
| `dfSelectOption` | `DfSelectOptionTemplate` | Each option in the popup                    |
| `dfSelectValue`  | `DfSelectValueTemplate`  | The selected value or each multi-select tag |
| `dfSelectFooter` | `DfSelectFooterTemplate` | Fixed content below the options             |

Use `let-option` in option and value templates to read `option.label` and `option.value`. Keep templates non-interactive
and provide meaningful labels for screen readers and keyboard search.

For a single-select example, see the [country code picker](/components/input/developer#input-group).

# Selection and clearing

Use `[(value)]` to read or control selection. For programmatic changes, update the bound signal.
The model contains application values, not option descriptors.

Single select commits a choice and closes the popup. Multiple select toggles each choice immediately and keeps the
popup open; dismissing it does not revert those changes.

Add `clearable` to show a clear button when the model is non-empty and the control is editable.
Clearing resets single select to `null` and multiple select to `[]`, including disabled or unmatched selections.

<df-md-alert type="warning" title="Required fields can still be cleared">

`required` supplies required metadata; it neither prevents clearing nor adds a validator. Let the attached form validate
the empty value.

</df-md-alert>

Use `(valueChange)` when a user selection or clear action needs additional handling. External model writes are not
echoed through this output. `(open)` and `(close)` report popup transitions, while `(touch)` reports focus leaving the
whole control, not movement between its combobox, tags, clear button and popup.

<df-demo-select-selection-wrapped layout="compact" />

Changing the available options does not change the model. Single select shows the placeholder when its value has no
matching option; multiple select shows only matching values as tags.

# Forms and validation

Both controls support Signal Forms, Reactive Forms and Remplate-driven Forms. Use one binding style per instance:

```angular-html
<df-select [options]="cities" [formField]="cityForm.city" aria-label="City" />
<df-select [options]="cities" [formControl]="cityControl" aria-label="City" />
<df-select [options]="cities" [(ngModel)]="city" name="city" aria-label="City" />
```

Import `FormField` from `@angular/forms/signals`, `ReactiveFormsModule` or `FormsModule` for the chosen integration.
Use `T | null` form values for single select and `T[]` for multiple select. When a form is attached, let it own
the disabled state rather than supplying a separate `[disabled]` binding.

For Signal Forms, `required` alone does not reject an empty array. Combine required metadata with `minLength(path, 1)`
when at least one selection is mandatory:

```angular-ts
import { signal } from '@angular/core';
import { FormField, form, minLength, required } from '@angular/forms/signals';

readonly selectedCities = signal<string[]>([]);
readonly citiesForm = form(this.selectedCities, (path) => {
  required(path);
  minLength(path, 1);
});
```

The demo validates a required single value and a non-empty array. Activate **Validate** to reveal errors, then select
or clear values to see validation update.

<df-demo-select-validation-wrapped layout="compact" />

Compose labels, hints and validation messages with `df-form-field`; see the
[Form field developer documentation](/components/form-field/developer) for error and hint examples.
By default, invalid styling appears after the control is touched. Use `alwaysShowInvalid` to expose an attached form's
invalid state before that.

# States, sizing and accessible names

`disabled` prevents user changes and removes the control's tab stops. `readonly` prevents opening, clearing and
selection changes while keeping the combobox focusable. Both states still accept programmatic model writes.

An individually disabled option cannot be selected, deselected or removed as a tag by the user, but an existing model
selection remains visible. The control's clear action can still remove it.

Set `size` to `sm`, `md` or `lg`. When omitted, the control inherits the size of its input group or form field and otherwise defaults to `md`.

Give each control a visible `df-label`, or provide `aria-label` or `aria-labelledby`. Explicit `aria-labelledby` takes
precedence over `aria-label`, which takes precedence over the associated DF label. A placeholder is not a label.

The `id` input belongs to the internal combobox, not the component host. `aria-describedby` is combined with visible DF
hints and errors; multiple select also adds a description of its selected values.
Use a template reference and `focus()` when the application needs to focus the combobox.

<df-demo-select-states-wrapped layout="compact" />

# Multiple selection

Selected values appear as removable tags in model order. By default, the control fits a leading sequence of tags on
one line and shows **+N** for hidden selections. Activating **+N** expands all tags over multiple lines; **See less** collapses
them again. Expansion does not open the popup or change selection.

The fit updates when tags or control width change. If every tag fits after removal or resizing, the control collapses
automatically. Clearing also restores the collapsed view.

Tag labels stay on one line, are capped at `30ch` and use ellipsis when needed. Enabled tags reveal truncated text in a
tooltip on hover or focus, except while the popup is open. The accessible labels and popup options retain the full text.

Clicking a tag's body opens the popup without changing selection; its close control removes only that selection.
Readonly controls show all selected tags without removal controls or an overflow disclosure. Disabled controls cannot
expand or collapse.

The demo starts with enough selections to overflow. Expand **+N**, remove tags or clear the control to explore its display
and focus behavior.

<df-demo-select-multiple-wrapped layout="compact" />

# Grouped options

Both controls support one level of grouping. In an array, add a `{ label, options }` entry. In a template, import
`DfOptionGroup` from `@design-factory/angular/select` and wrap the relevant `df-option` elements in a `df-option-group`.
Disabling a group disables its options without removing existing selections.

<df-demo-select-declarations-wrapped layout="compact" />

## Selectable groups

Group headings are labels by default. On `df-multi-select`, add `selectableGroups` to make them select-all rows with
checked and indeterminate states.

Group toggles affect only enabled options and update the model once per toggle. Disabled selections and unmatched model
values are preserved. While the popup is open, Ctrl/Meta+A toggles all enabled options with the same preservation rules.

The demo leaves disabled options unselected and includes a disabled group. Toggle **Enable group selection** to compare
ordinary headings with selectable group rows.

<df-demo-select-groups-wrapped layout="compact" />

# Keyboard interaction

In both controls, Up/Down Arrow and Enter/Space open the popup. While open, Up/Down Arrow wraps through enabled rows,
Home/End moves to the first/last enabled row, and typing navigates by label. Navigation alone never changes selection.
Matching uses Angular's `LOCALE_ID` and supports repeated-key cycling.

| Action                    | Single select                                     | Multiple select                                 |
| ------------------------- | ------------------------------------------------- | ----------------------------------------------- |
| Enter/Space while open    | Commits the active option and closes.             | Toggles the active row and stays open.          |
| Type a label while closed | Selects a match without opening.                  | Opens and navigates without selecting.          |
| Escape or Alt+Up          | Closes without committing the active candidate.   | Closes without reverting previous toggles.      |
| Tab/Shift+Tab             | Closes without committing and moves focus onward. | Closes without toggling and moves focus onward. |

In multiple select, Tab skips individual tags. From the closed combobox, Right Arrow focuses the first enabled tag and
Left Arrow the last. Left/Right moves between enabled tags and back to the combobox at either end; directions reverse in
RTL. Navigating to a hidden tag expands the selection before focusing it.

Enter/Space or Up/Down Arrow on a focused tag opens the popup with its option active.
Delete/Backspace removes the tag and focuses the next enabled tag, then the previous one, or the combobox if none remain.
Pointer removal follows the same focus rules. Readonly and disabled controls do not support tag navigation.

# Localized labels

Use `provideDfSelectConfig` for scoped text defaults, or override them on an individual control. Component inputs take
precedence over scoped configuration, which takes precedence over built-in localized labels.

```angular-ts
import { provideDfSelectConfig } from '@design-factory/angular/select';

// Component or application providers:
providers: [
  provideDfSelectConfig({
    ariaClearButtonLabel: 'Reset selection',
    seeLessLabel: 'Show fewer',
    overflowLabel: (count) => `+${count}. Show every selected city`
  })
];
```

`ariaClearButtonLabel` applies to both controls. Multiple select also supports `seeLessLabel`, `overflowLabel`,
`selectionLabel` and `tagLabel`. Include the visible `+N` in a custom overflow label, and preserve the removal instruction
in a custom removable-tag label.

The default selected-values description formats all matched, deduplicated labels with `Intl.ListFormat` using Angular's
`LOCALE_ID`. Keep the document language consistent with that locale for screen-reader pronunciation.
