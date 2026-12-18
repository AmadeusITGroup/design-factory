# Select

Non-editable single- and multiple-value controls, imported from `@design-factory/angular/select`.
Use `DfSelect` for one value and `DfMultiSelect` for an array of values.
Search, free-form tagging and virtual scrolling are not built into these controls.

## API

### Basic usage

```ts
import { DfMultiSelect, DfSelect, type DfSelectEntry } from '@design-factory/angular/select';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';

// Standalone component imports:
imports: [DfSelect, DfMultiSelect, DfFormField, DfLabel];
```

```html
<df-form-field>
  <df-label>City</df-label>
  <df-select [options]="cities" [(value)]="city" clearable />
</df-form-field>

<df-form-field>
  <df-label>Cities</df-label>
  <df-multi-select [options]="cities" [(value)]="selectedCities" placeholder="Select cities" clearable />
</df-form-field>
```

For example, the component state can use:

```ts
readonly cities: readonly DfSelectEntry<string>[] = [
  'Paris',
  'Nice',
  { value: 'cannes', label: 'Cannes', disabled: true }
];
city: string | null = null;
selectedCities: string[] = [];
```

### Shared inputs

`T` is the application's non-null option value type.

| Input                  | Type                          | Default                               | Description                                                                               |
| ---------------------- | ----------------------------- | ------------------------------------- | ----------------------------------------------------------------------------------------- |
| `options`              | `readonly DfSelectEntry<T>[]` | Omitted                               | Array source; omit it when using declarations. Bound `null` or `undefined` is invalid.    |
| `compareWith`          | `(a: T, b: T) => boolean`     | Strict equality                       | Determines option/model identity and option uniqueness.                                   |
| `placeholder`          | `string`                      | No text                               | Displayed when no model value matches an available option.                                |
| `clearable`            | `boolean`                     | `false`                               | Shows Clear for a non-empty model while editable.                                         |
| `container`            | `'body' \| null`              | `null`                                | Renders inline by default; `'body'` escapes clipping via the body or closest open dialog. |
| `popupWidth`           | `'trigger' \| 'content'`      | `'trigger'`                           | `'content'` lets the popup grow past the trigger width to fit its options.                |
| `disabled`             | `boolean`                     | `false`                               | Removes tab stops and prevents user changes.                                              |
| `readonly`             | `boolean`                     | `false`                               | Keeps the combobox focusable but prevents opening, clearing and selection changes.        |
| `size`                 | `'sm' \| 'md' \| 'lg'`        | Parent form field's size, else `'md'` | Explicit values override inherited sizing.                                                |
| `id`                   | `string`                      | Generated `dfId-[number]`             | ID applied to the internal combobox, not the host.                                        |
| `required`             | `boolean`                     | Inferred from the attached form       | Required metadata; does not prevent clearing or add a validator.                          |
| `alwaysShowInvalid`    | `boolean`                     | `false`                               | Shows an attached form's invalid state before the control is touched.                     |
| `aria-label`           | `string`                      | Omitted                               | Accessible name for the combobox and listbox; overrides an associated DF label.           |
| `aria-labelledby`      | `string`                      | Omitted                               | Naming element IDs; takes precedence over `aria-label` and the associated DF label.       |
| `aria-describedby`     | `string`                      | Omitted                               | Description IDs, extended with visible DF hints and errors.                               |
| `ariaClearButtonLabel` | `string`                      | Localized `'Clear selection'`         | Clear button's accessible name; also configurable through DI.                             |

Both disabled and readonly controls still accept model writes.
Clear resets single select to `null` and multiple select to `[]`, even when required.

### Models, outputs and methods

| Component       | `value` model | Default / empty value |
| --------------- | ------------- | --------------------- |
| `DfSelect`      | `T \| null`   | `null`                |
| `DfMultiSelect` | `T[]`         | `[]`                  |

| Output / method                       | Description                                                                                                                      |
| ------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `valueChange`                         | Emits the application value when a user changes selection or clears. Supports `[(value)]`; external model writes are not echoed. |
| `open`                                | Emits `void` when the popup changes from closed to open.                                                                         |
| `close`                               | Emits `void` when the popup changes from open to closed; no initial close event.                                                 |
| `touch`                               | Emits `void` when focus leaves the composite control, not on opening or internal focus moves.                                    |
| `focus(options?: FocusOptions): void` | Focuses the combobox unless disabled.                                                                                            |

### Options and identity

Provide `readonly DfSelectEntry<T>[]` through `options`, or declare `df-option` and optional one-level
`df-option-group` children. Never combine both sources, even with an empty array.
Each option has a unique non-null `value`, a plain `label` and optional `disabled` state.
String, number, boolean, bigint and symbol options can be supplied directly. Their labels use
`String(value)` while the model retains the original primitive, including `0`, `false` and `''`.
Primitives and descriptors can be mixed, including within groups. Use descriptors for object values,
custom labels or individually disabled choices:

```html
<df-select [options]="['Paris', 'London', 'Rome']" [(value)]="city" aria-label="City" />
<df-multi-select [options]="[1, 2, 3]" [(value)]="selectedNumbers" aria-label="Numbers" />
```

Array groups contain `{ label, options, disabled? }`; empty groups are omitted.
Group disabling applies to its children and retains any existing model selections.

Declarations derive their label from normalized inline text unless an explicit label is supplied.
Inferred labels are read after rendering and follow live inline text changes.
Use `compareWith` when equivalent objects do not share the same reference:

```ts
readonly compareCities = (a: City, b: City) => a.id === b.id;
```

```html
<df-select [options]="cityOptions" [compareWith]="compareCities" [(value)]="selectedCity" aria-label="City" />
```

An unmatched single value displays the placeholder. Multiple select renders only matched values as tags,
in model order, deduplicated under `compareWith`. Unmatched and duplicate values remain in the model:
option changes never rewrite it.

Applications can load and replace options asynchronously. There is no built-in fetch or loading indicator.
Always supply an array to a bound `options` input, including before data is available:

```html
<!-- Import AsyncPipe for an observable source. -->
<df-select [options]="(cities$ | async) ?? []" [(value)]="city" aria-label="City" />
```

### Declarations and display templates

Import `DfOption` and `DfOptionGroup` from `@design-factory/angular/select` for declarations.
Import the corresponding directive for each template slot:

| Directive                | Template attribute | Content                                                                   |
| ------------------------ | ------------------ | ------------------------------------------------------------------------- |
| `DfSelectOptionTemplate` | `dfSelectOption`   | Shared popup option display. Inline declaration content takes precedence. |
| `DfSelectValueTemplate`  | `dfSelectValue`    | Single selected display or each multiple-select tag.                      |
| `DfSelectHeaderTemplate` | `dfSelectHeader`   | Popup content before the scrolling listbox.                               |
| `DfSelectFooterTemplate` | `dfSelectFooter`   | Popup content after the scrolling listbox.                                |

```html
<df-select [(value)]="city" aria-label="City">
  <df-option value="paris" label="Paris"><strong>Paris</strong></df-option>
  <df-option-group label="Riviera">
    <df-option value="nice" label="Nice" />
    <df-option value="cannes" label="Cannes" disabled />
  </df-option-group>
  <ng-template dfSelectOption let-option>City: {{ option.label }}</ng-template>
  <ng-template dfSelectValue let-option>{{ option.label }}</ng-template>
  <ng-template dfSelectHeader><strong>Available cities</strong></ng-template>
  <ng-template dfSelectFooter><span>Choose one city</span></ng-template>
</df-select>
```

Declare slots inside the owning select, with no input bindings; each slot accepts one template.
Option and value templates receive the normalized option as `$implicit`, plus `selected`, `active`
and effective `disabled` flags. A value template always has `selected = true` and `active = false`.
Angular does not infer the owning select's application-specific `T` for these template slots.
The selected display uses only the value template or plain label, never an implicit copy of popup content.
Header and footer slots receive no option context and remain outside option navigation.
All display content must be non-interactive.

### Forms and accessibility

Both controls implement `FormValueControl` and support Signal Forms, Reactive Forms and template-driven interop.
Use one binding style per instance; import `FormField`, `ReactiveFormsModule` or `FormsModule` as appropriate:

```html
<df-select [options]="cities" [formField]="cityForm.city" aria-label="City" />
<df-select [options]="cities" [formControl]="cityControl" aria-label="City" />
<df-select [options]="cities" [(ngModel)]="city" name="city" aria-label="City" />
```

Use `T | null` form values for single select and `T[]` for multiple select.
For Signal Forms, `required` alone does not reject `[]`. Apply `minLength(path, 1)` to validate
a non-empty array, together with `required(path)` for required metadata:

```ts
readonly selectedCities = signal<string[]>([]);
readonly citiesForm = form(this.selectedCities, (path) => {
  required(path);
  minLength(path, 1);
});
```

```html
<df-multi-select [options]="cities" [formField]="citiesForm" aria-label="Cities" />
```

Import `signal` from `@angular/core` and `form`, `required`, `minLength` and `FormField` from
`@angular/forms/signals` for this example. When a form is attached, let it own the disabled state.

Use `DfFormField` to associate DF labels, sizing, validation, hints and errors.
Supply a visible DF label or `aria-label`/`aria-labelledby`.
Explicit naming IDs take precedence over an explicit name, which takes precedence over the associated DF label.
The control's `id` belongs to its combobox, and `aria-describedby` is merged with visible DF hints and errors.
Multiple select also appends its selected-values description.

### Single-select keyboard interaction

Up/Down Arrow opens the popup. It starts at the enabled selected option when available,
otherwise the first/last enabled option respectively.
While open, Up/Down Arrow wraps between enabled options; Home/End moves to the first/last enabled option.
Navigation alone never changes the value.
Enter/Space opens a closed popup, or commits the active option and closes an open popup.
Tab/Shift+Tab closes without committing and moves focus normally.
Escape or Alt+Up closes without committing the active candidate.

Closed type-to-select commits the matching option without opening.
Open type-to-select only navigates. Matching uses Angular's `LOCALE_ID` and supports repeated-key cycling.

### Multiple selection

`DfMultiSelect` shares options, declarations, display templates, sizing, forms and configuration with single select.
A value template customizes each selected tag's content.

#### Additional inputs

| Input              | Type                                                         | Default                                       | Description                                                                      |
| ------------------ | ------------------------------------------------------------ | --------------------------------------------- | -------------------------------------------------------------------------------- |
| `selectableGroups` | `boolean`                                                    | `false`                                       | Makes group headings select-all rows with checked and indeterminate states.      |
| `seeLessLabel`     | `string`                                                     | Localized `'See less'`                        | Expanded disclosure label.                                                       |
| `overflowLabel`    | `(hiddenCount: number) => string`                            | Localized `'+N. Show all selected values'`    | Collapsed disclosure's accessible label; include the visible `+N` in the result. |
| `selectionLabel`   | `(options: readonly { readonly label: string }[]) => string` | Locale-aware list                             | Combobox description from matched, deduplicated options in selection order.      |
| `tagLabel`         | `(label: string) => string`                                  | Localized `'{label}. Press Delete to remove'` | Accessible label of an enabled removable tag.                                    |

The four label inputs can also be configured through `provideDfSelectConfig`; component inputs take precedence.
Readonly, disabled and individually disabled tags use their plain option label without a removal hint.

#### Overflow and tag display

Selections render as `df-tag` elements. The control fits the longest leading sequence
of tags on one line, reserving room for clear, chevron and a `+N` overflow indicator.
The fit is recomputed when the control's width or tags change.
Tags are capped at `30ch` and constrained by the remaining space. Labels stay single-line in every state.
Overflowing labels use text ellipsis without shrinking the remove control;
at least one tag remains visible whenever space permits.
Enabled tags show their full truncated text in a tooltip on hover or focus.
Tag tooltips are hidden while the popup is open and disabled for disabled controls or individually disabled tags.
Accessible labels and popup options retain the full text.

Activate `+N` to show all tags over multiple lines, with clear and chevron vertically centered on the right.
The disclosure follows the last tag and becomes `See less`; activate it again to collapse.
When all tags fit on one line after removal or resizing, the control collapses automatically and hides the disclosure.
Expansion does not open the popup or change the value.
Disabled controls cannot expand or collapse. Clearing restores the compressed view.

Readonly controls always show all selections as neutral soft tags, without close controls or a disclosure button.
Their tag containers remain excluded from tab navigation; truncated text is available on hover and
in the combobox's selected-values description. The same `30ch` cap and single-line behavior apply.

#### Tag interaction

Clicking an enabled tag's body opens the popup without changing selection and focuses the combobox.
Focusing a tag does not open the popup. Clicking its close control only removes that selection.
Tab/Shift+Tab skips individual tags; the combobox, disclosure and Clear remain tab stops.
From the closed combobox, Right Arrow focuses the first enabled selected tag and Left Arrow focuses the last.
Left/Right moves between enabled tags, returning to the combobox at either end. Directions reverse in RTL.
Navigating to a hidden tag expands the selected values before focusing it.
Up/Down Arrow or Enter/Space on a focused tag opens the popup with its option active, without changing selection.
Delete/Backspace removes it and focuses the next enabled tag, then the previous enabled tag, or the combobox if none remain.
Pointer removal follows the same adjacent-tag focus behavior. Readonly and disabled controls do not support tag navigation.

#### Popup keyboard interaction

Checkbox options toggle immediately without closing. Arrow keys, Home/End and typeahead navigate
without changing selection. Typing matching text while closed opens the popup without selecting.
Enter/Space opens a closed popup or toggles the active row in an open popup;
Tab closes without selecting it. Escape/Alt+Up closes without reverting already toggled choices.
Ctrl/Meta+A toggles all enabled options while open.

#### Group selection

Group headings are non-selectable labels by default. Set `selectableGroups` to `true` to turn them
into select-all rows with checked and indeterminate checkbox states. They then participate
in keyboard navigation and update the model once per toggle. Disabled children are excluded from
group and select-all changes; their existing values and unmatched model values are preserved.
Individually disabled selected tags cannot be removed, but the control's clear action resets the
entire selection to `[]`.

### Configuration and localization

`provideDfSelectConfig` provides scoped text defaults for both controls.
Component label inputs override scoped configuration, which overrides built-in localized defaults.
Only `ariaClearButtonLabel` applies to single select; the other four properties apply to multiple select.

```ts
import { injectDfSelectConfig, provideDfSelectConfig } from '@design-factory/angular/select';

// Component or application providers:
providers: [
  provideDfSelectConfig({
    ariaClearButtonLabel: 'Reset selection',
    seeLessLabel: 'Show fewer',
    overflowLabel: (count) => `+${count}. Show every selected city`
  })
];
```

`injectDfSelectConfig()` returns a writable, reactive signal of scoped partial defaults.
Call it in an injection context outside a reactive computation, then retain and update/read the signal reactively.
`DfSelectConfig` is the exported configuration type; provider overrides merge with parent configuration.

The built-in `selectionLabel` uses `Intl.ListFormat` with Angular's `LOCALE_ID`, initialized alongside the
other multiple-select translations. It formats all matched selected labels with locale-specific separators
and conjunctions. Keep the document language consistent with the locale for screen-reader pronunciation.

## Notes

- Option fetching, loading indicators and filtering belong to the application. Updating an options array after
  loading is supported; an empty list has no special display or message.
- Clearing is allowed for required fields; validation remains the application's responsibility.
- Inline option content, display templates and popup header/footer content must not contain interactive descendants.

## ADR

- Option declarations and live content mounting are shared through the internal Angular entrypoint.
  `DfOption` and `DfOptionGroup` remain available from `@design-factory/angular/select`.
- `DfSelectBase` shares option normalization, popup lifecycle, accessibility and navigation.
  `DfSelect` and `DfMultiSelect` own their respective models, selection, commit and clear behavior.
- Angular owns option normalization, selection, forms and rendering. The small headless widget owns
  only overlay state, shared Floating UI positioning, outside-pointer dismissal and Escape stacking.
- The popup renders inline by default, like dropdown. With `container="body"`, it renders in the
  nearest open dialog, or the document body, to escape clipping ancestors.
  It follows scrolling/resizing, matches trigger width, flips vertically and inherits direction.
  In `DfModal`, this lets the popup extend beyond the modal surface while staying in the dialog's top layer.
  For custom native dialogs, set `overflow: visible` on the dialog and put scrolling on an inner wrapper
  if the popup should extend past the dialog's edges.
  With `popupWidth="content"`, it is at least as wide as the trigger and grows to fit its options within the
  available space.
- During popup navigation, DOM focus remains on the combobox; `aria-activedescendant` identifies the candidate.
  Navigation does not write the model. Single select commits with Enter/Space and closes; multiple select toggles
  without closing or requiring modifiers. Tab and Escape dismiss without committing the active candidate.
  Dismissal never reverts previous multiple-select toggles.
- Closed type-to-select commits only in single select. Multiple select opens and navigates to a match instead.
  Open type-to-select only navigates in both variants, including repeated-key cycling.
- Multiple-select checkbox prefixes use inert `DfCheckbox` renderers: option semantics and keyboard
  focus remain on the listbox/combobox, without nested checkbox tab stops. `DfCheckboxGroup` cannot
  directly coordinate these rows: it expects projected, focusable checkbox controls and derives
  state from every child, rather than only enabled options.
- Tags and clear are siblings of the trigger, not interactive descendants of a button.
  Overflow measurement uses rendered tag widths and an inert `DfTagButton`.
  The visible `DfTagButton` exposes independent disclosure state with `aria-expanded`.
- Declarative options remain instantiated while closed. Their existing Angular-owned inline content
  moves into the popup and returns on dismissal; it is not cloned and retains live bindings.
- Styles use shared DF input primitives and semantic tokens, not ng-select CSS or DOM conventions.
