# Input

`dfInput` is a directive on the native `<input>` element. `df-input-group` is an optional wrapper composing it with
addons - text, icons, buttons, dropdowns - and a built-in clear button.

`dfTextArea` is the equivalent directive for the native `<textarea>` element. It can be used standalone or as a form
field control, but is not supported inside `df-input-group`.

## API

Import the standalone exports from `@design-factory/angular/input`.

```html
<input dfInput type="text" [(value)]="text" [disabled]="boolean" [readonly]="boolean" [dfSize]="'sm' | 'md' | 'lg'" />

<textarea
  dfTextArea
  [(value)]="description"
  [disabled]="boolean"
  [readonly]="boolean"
  [dfSize]="'sm' | 'md' | 'lg'"
></textarea>

<!-- as a form field control -->
<df-form-field>
  <df-label>Label</df-label>
  <input dfInput [formControl]="control" />
</df-form-field>

<df-form-field>
  <df-label>Description</df-label>
  <textarea dfTextArea [formControl]="descriptionControl"></textarea>
</df-form-field>

<!-- grouped with addons -->
<df-input-group [size]="'sm' | 'md' | 'lg'">
  <button dfAddonStart>...</button>
  <input dfInput />
  <df-addon-text dfAddonEnd>%</df-addon-text>
</df-input-group>
```

The following API is shared by `dfInput` and `dfTextArea`:

| Input      | Type                   | Default                   | Description                                                        |
| ---------- | ---------------------- | ------------------------- | ------------------------------------------------------------------ |
| `id`       | `string`               | Generated `dfId-[number]` | Inherited from `DfFormFieldControl`.                               |
| `value`    | `string`               | `''`                      | A `model()`, two-way bindable as `[(value)]`.                      |
| `disabled` | `boolean`              | `false`                   | Disables the native control.                                       |
| `readonly` | `boolean`              | `false`                   | Makes the native control readonly.                                 |
| `required` | `boolean`              | Attached control's value  | Inherited from `DfFormFieldControl`.                               |
| `dfSize`   | `'sm' \| 'md' \| 'lg'` | Parent's size or `'md'`   | Own value, else the inherited size, else `'md'`. See sizing below. |

| Output / method | Description                                                      |
| --------------- | ---------------------------------------------------------------- |
| `touch`         | `void`, on blur. Used to mark the attached form control touched. |
| `focus()`       | Focuses the native input.                                        |

```ts
// standalone imports
imports: [DfInput, DfTextArea, DfInputGroup, DfAddonStart, DfAddonEnd, DfAddonText, DfInputClear];
```

### Signal Forms

`DfInput` and `DfTextArea` implement `FormValueControl<string>`, so they work with Signal Forms through `[formField]`,
in addition to `[formControl]` / `formControlName` and `[(ngModel)]`.

```html
<input dfInput [formField]="form.email" /> <textarea dfTextArea [formField]="form.description"></textarea>
```

### Number input

Import `DfNumberInput` for `input[dfNumberInput]`. Its `value` model is `number | null` and an empty field is `null`.
`type` accepts `text` or `number` and defaults to `text`. `inputmode` defaults to `decimal` and also accepts `numeric`.

```html
<input dfNumberInput [formField]="form.amount" />
```

With Signal Forms, input that cannot be parsed as a number produces a `parse` error.

### Sizing

An explicit `dfSize` takes precedence for both directives. Without one, `dfInput` inherits the parent
`df-input-group` size, then the parent form field size. `dfTextArea` inherits only the parent form field size. Both
default to `'md'` when there is no inherited size.

### Input group

`df-input-group` wraps a required `dfInput` and projects content through two named slots:

- `[dfAddonStart]` / `[dfAddonEnd]`: elements outside the input container - typically a button, dropdown, select,
  or a separately bordered `df-addon-text` segment.
- Unmatched content (`dfInput`, inline icons and `df-input-clear`) renders in between, inside a container that
  focuses the input when clicked. Inline icons need neither addon directives nor `df-addon-text`.

```html
<!-- icon prefix -->
<df-input-group>
  <df-icon class="fal fa-magnifying-glass" />
  <input dfInput type="search" [(value)]="query" />
</df-input-group>

<!-- clearable input -->
<df-input-group>
  <input dfInput [(value)]="query" />
  <df-input-clear />
</df-input-group>
```

`df-input-clear` renders a `dfIconButton` that clears the input's `value` and refocuses it, but only while the input
has a value. It is disabled whenever the input itself is disabled or readonly, and its `aria-label` defaults to a
localized `'Clear input'` string, overridable via `[aria-label]`.

A `df-select` addon is as wide as its selected value. If values can be long, limit its width (for example
`style="max-width: 10rem"`) so the input keeps its space; the value is then truncated with an ellipsis.

`size` set on `df-input-group` is applied to the grouped `dfInput`, `df-addon-text`, `df-input-clear`, and `df-select` addons. Without an
explicit size, the group falls back to the parent form field's size, then `'md'`.

## Notes

- `df-input-clear`'s button is only rendered in the DOM while the input has a value, so it never traps focus on an
  empty field.
- `dfInput` and `dfTextArea` work with `ReactiveFormsModule` (`[formControl]`), `FormsModule` (`[(ngModel)]`), and Signal
  Forms (`[formField]`).
- `aria-invalid`, `aria-required`, and `aria-describedby` are managed by `DfFormFieldControl` and only appear when
  relevant (attached control invalid/touched, required, or described by hints/errors).

## ADR

- `dfInput` and `dfTextArea` are attribute directives on native controls, not wrapper components, so they keep native
  behavior (autofill, IME composition, native validation attributes) for free.
- Both directives extend `DfFormFieldControl` and implement Signal Forms' `FormValueControl<string>`, which also drives
  reactive and template-driven forms through Angular's built-in interop.
- `dfTextArea` is not supported inside `df-input-group`; unlike a single-line input, it has no addon composition API.
- `df-input-group` requires exactly one projected `dfInput` (`contentChild.required`). It is a layout/addon primitive,
  not a form field control itself, and does not extend `DfFormFieldControl`.
- Addons are marked with `dfAddonStart` / `dfAddonEnd` directives rather than fixed start/end content projection slots
  bound to element type, so any element - button, dropdown, select, `df-addon-text` - can be used as an addon.
- `df-addon-text` and `df-input-clear` read their size from the parent `df-input-group` rather than exposing their own
  `size` input, keeping sizing consistent within a group.
- `df-input-clear` is a dedicated component rather than a documented recipe, since it needs access to the grouped
  `dfInput` instance to read/clear its value and forward disabled/readonly state.
- The input group container forwards clicks to the input's `focus()` so clicking anywhere in the group (e.g. padding
  around an addon) behaves like clicking the native input.
