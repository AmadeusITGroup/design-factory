# Checkbox

`DfCheckbox` is the next-generation Design Factory checkbox. It renders a native checkbox and its associated label
inside `DfFormField`, and exposes signal-based Angular APIs.

```ts
import {
  DfCheckbox,
  DfCheckboxButton,
  DfCheckboxButtonGroup,
  DfCheckboxGroup,
  DfCheckboxGroupParent
} from '@design-factory/angular/checkbox';
import { DfFormField } from '@design-factory/angular/form-field';
```

## API

### Basic and controlled usage

```html
<df-form-field>
  <df-checkbox [(checked)]="marketingEnabled">Receive product updates</df-checkbox>
</df-form-field>

<df-form-field>
  <df-checkbox [checked]="allSelected()" [indeterminate]="someSelected()" (checkedChange)="setAll($event)">
    Select all
  </df-checkbox>
</df-form-field>
```

`checked` is a `model<boolean>()`, so it supports both one-way `[checked]` bindings with `(checkedChange)` and two-way
`[(checked)]` bindings. `indeterminate` controls the native checkbox's visual indeterminate state; it does not make
the value `true`.

### Angular forms

`DfCheckbox` implements Angular Signal Forms' `FormCheckboxControl` contract. Its `checked` model synchronizes with
Reactive Form controls and Signal Form fields without a custom `ControlValueAccessor`.

```ts
readonly preferences = new FormGroup({
  marketing: new FormControl(false, { nonNullable: true })
});
```

```html
<form [formGroup]="preferences">
  <df-form-field>
    <df-checkbox formControlName="marketing">Receive product updates</df-checkbox>
  </df-form-field>
</form>
```

### Signal Forms

For new forms, import `FormField`, bind a field with `[formField]`, and use the form model as the source of truth.

```ts
import { Component, signal } from '@angular/core';
import { FormField, form, required } from '@angular/forms/signals';
import { DfCheckbox } from '@design-factory/angular/checkbox';
import { DfFormField } from '@design-factory/angular/form-field';

@Component({
  imports: [DfCheckbox, DfFormField, FormField],
  template: `
    <form>
      <df-form-field>
        <df-checkbox [formField]="preferences.marketing">Receive product updates</df-checkbox>
      </df-form-field>
    </form>
  `
})
export class PreferencesComponent {
  readonly model = signal({ marketing: false });
  readonly preferences = form(this.model, (schema) => required(schema.marketing));
}
```

For a signal-form checkbox inside `DfFormField`, use `[formField]` on `df-checkbox`. Required state, touched/invalid
state, hints, errors, and `aria-describedby` integration are inherited from `DfFormFieldControl`.

```html
<df-form-field>
  <df-checkbox [formField]="preferences.terms">Accept the terms</df-checkbox>
  <df-error on="required">You must accept the terms.</df-error>
</df-form-field>
```

For a Signal Forms checkbox group, apply `atLeastOneChecked` to a dedicated object containing only the group's checkbox values:

```ts
import { signal } from '@angular/core';
import { apply, form } from '@angular/forms/signals';
import { atLeastOneChecked } from '@design-factory/angular/checkbox';

readonly model = signal({
  channels: { productUpdates: false, serviceNotifications: false }
});

readonly preferences = form(this.model, (schemaPath) => {
  apply(schemaPath.channels, atLeastOneChecked);
});
```

Bind the aggregate object to `df-checkbox-group`, then bind each option to a boolean field within that object. When no option is selected, `atLeastOneChecked` creates one tree error path per option. The group forwards its touched state and aggregates its child invalid state, so no manual invalid CSS bindings are needed.

```html
<df-form-field>
  <df-label>Notification preferences</df-label>
  <df-checkbox-group [formField]="preferences.channels">
    <df-checkbox-group-parent>Select all</df-checkbox-group-parent>
    <df-checkbox [formField]="preferences.channels.productUpdates">Product updates</df-checkbox>
    <df-checkbox [formField]="preferences.channels.serviceNotifications">Service notifications</df-checkbox>
  </df-checkbox-group>
  <df-error on="atLeastOneChecked">Select at least one option.</df-error>
</df-form-field>
```

### Checkbox groups

`DfCheckboxGroup` is a `DfFormFieldControl` that renders a labelled `role="group"` container. Place a
`DfLabel` directly before the group inside `DfFormField`; the parent owns group sizing, accessible naming, hints,
errors, and `aria-describedby` wiring. The application remains the source of truth for each child checkbox, which can
bind directly to its own Signal Form field or Reactive Form control.

For a shallow select-all pattern, project `df-checkbox-group-parent` inside the group. Its content becomes the select-all checkbox label, so it can include text, icons, or other label markup. The group derives its checked and indeterminate states from projected child `DfCheckbox` controls, then writes a select-all toggle through the child checkbox models. No separate summary-state binding is needed. Project option checkboxes directly into the group; it renders them inside its `.df-nested-checkboxes` container.

```html
<df-form-field size="sm">
  <df-label infoTooltip="Choose every channel you want to receive." infoAriaLabel="About notification preferences">
    Notification preferences
  </df-label>
  <df-checkbox-group>
    <df-checkbox-group-parent>Select all</df-checkbox-group-parent>
    <df-checkbox [formField]="preferences.channels.productUpdates">Product updates</df-checkbox>
    <df-checkbox [formField]="preferences.channels.serviceNotifications">Service notifications</df-checkbox>
  </df-checkbox-group>
  <df-error on="atLeastOneChecked">Select at least one option.</df-error>
  <df-hint>Choose all that apply.</df-hint>
</df-form-field>
```

The same pattern works with Reactive Forms by binding each child checkbox with `formControlName`. For aggregate reactive validation, place the checkbox controls in a nested `FormGroup`, apply its validator there, and attach that group to `df-checkbox-group` with `formGroupName`. The group derives and propagates that nested group's touched-invalid state automatically. For Signal Forms aggregate validation, bind the group to the validated object with `[formField]` and bind each child checkbox to one of its boolean fields.

For a matching aggregate validation message, project `DfError on="atLeastOneChecked"` into the parent `DfFormField`; it becomes visible once the group is touched and invalid. This produces one feedback region and gives the group the visible feedback IDs through `aria-describedby`.

### Button-style checkbox groups

For compact multi-select filters, use `DfCheckboxButtonGroup` with direct `DfCheckboxButton` children. `DfCheckboxButton` has the same checkbox inputs, outputs, native semantics, and Angular forms support as `DfCheckbox`, but renders its label as a button. The group renders solid buttons by default. Set
`appearance="outline"` for outline buttons, `spaced` to separate choices rather than joining their borders, and provide
an accessible name with `aria-label` or `aria-labelledby`.

```html
<df-checkbox-button-group appearance="outline" spaced aria-label="Content types">
  <df-checkbox-button [(checked)]="images">Images</df-checkbox-button>
  <df-checkbox-button [(checked)]="videos">Videos</df-checkbox-button>
  <df-checkbox-button [(checked)]="documents">Documents</df-checkbox-button>
</df-checkbox-button-group>
```

### Inputs and Output

| API               | Type                   | Default                                     | Description                                                                  |
| ----------------- | ---------------------- | ------------------------------------------- | ---------------------------------------------------------------------------- |
| `id`              | `string`               | Generated `dfId-[number]`                   | ID applied to the internal native checkbox.                                  |
| `checked`         | `boolean` model        | `false`                                     | Checkbox value; supports `[(checked)]` and emits `checkedChange`.            |
| `indeterminate`   | `boolean`              | `false`                                     | Renders the checkbox's indeterminate state until the user changes it.        |
| `size`            | `'sm' \| 'md' \| 'lg'` | `'md'`                                      | Visual size. Can inherit from `DfFormField` when not set.                    |
| `disabled`        | `boolean`              | `false`                                     | Disables the checkbox. Disabled bound form controls also disable it.         |
| `required`        | `boolean`              | Inferred from a bound form control or field | Marks the native checkbox as required and drives form-field mandatory state. |
| `aria-label`      | `string \| null`       | `null`                                      | Accessible name for the internal checkbox when no visible label is present.  |
| `aria-labelledby` | `string \| null`       | `null`                                      | IDs of elements that label the internal checkbox.                            |
| `checkedChange`   | `boolean` output       | -                                           | Emitted whenever the `checked` model changes.                                |

When a `DfLabel` is projected into the enclosing `DfFormField`, it renders the sole required indicator. Otherwise,
`DfCheckbox` renders the required indicator after its projected label content.

#### `<df-checkbox-group>`

| API                     | Type                     | Default   | Description                                                                                                      |
| ----------------------- | ------------------------ | --------- | ---------------------------------------------------------------------------------------------------------------- |
| `DfLabel`               | Sibling component        | -         | Required visible group label; supplies the accessible name, required marker, and tooltip inputs.                 |
| `size`                  | `'sm' \| 'md' \| 'lg'`   | Inherited | Group size; the sibling DfLabel inherits its size from the group.                                                |
| `disabled`              | `boolean`                | `false`   | Disables projected `DfCheckbox` controls and `DfCheckboxGroupParent`.                                            |
| `formField`             | Signal Forms object      | -         | Binds Signal Forms group-level validation and propagates touched-invalid state to projected controls.            |
| `formGroupName`         | Reactive Forms directive | -         | Attaches a validated nested Reactive `FormGroup`; its touched-invalid state is propagated to projected controls. |
| `DfCheckboxGroupParent` | Projected component      | -         | Renders the group-controlled select-all checkbox with its projected label content.                               |
| `allChildrenChecked`    | `boolean` signal         | -         | Derived from projected child checkbox models.                                                                    |
| `indeterminate`         | `boolean` signal         | -         | Derived from projected child checkbox models.                                                                    |

#### `<df-checkbox-button-group>`

| API               | Type                         | Default        | Description                                                     |
| ----------------- | ---------------------------- | -------------- | --------------------------------------------------------------- |
| `appearance`      | `'solid' \| 'outline'`       | `'solid'`      | Button appearance for direct checkbox choices.                  |
| `spaced`          | `boolean`                    | `false`        | Adds gaps between choices instead of joining their borders.     |
| `orientation`     | `'horizontal' \| 'vertical'` | `'horizontal'` | Lays out choices in a row or column.                            |
| `mirror`          | `boolean`                    | `false`        | Uses inverse-surface button styling.                            |
| `size`            | `'sm' \| 'md' \| 'lg'`       | Inherited      | Button size; inherits the enclosing form field's resolved size. |
| `aria-label`      | `string \| null`             | `null`         | Accessible name for the button group.                           |
| `aria-labelledby` | `string \| null`             | `null`         | IDs of elements that label the button group.                    |

`DfCheckboxButtonGroup` is an accessible named `group`, not a `DfCheckboxGroup`. Use it for compact independent
multi-select filters; use `DfCheckboxGroup` when select-all coordination or aggregate form validation is needed.

`DfCheckbox` associates projected content with its internal native checkbox automatically. `DfCheckboxGroup` receives
its accessible name from its sibling `DfLabel` through `aria-labelledby`. `DfFormField` associates visible projected
`DfHint` and `DfError` feedback with the group through `aria-describedby`.

## Notes

### Disabled state

`[disabled]` disables the checkbox directly. A disabled bound Angular form control also keeps the checkbox disabled.

### No `readonly` mode

`DfCheckbox` deliberately has no `readonly` input. A checkbox communicates a binary choice, and a read-only checkbox
would remain focusable while rejecting a normal user action. Render the value as non-interactive content when editing
is unavailable; use `disabled` only when the unavailable checkbox should remain visible in the form.

### Accessibility

- The interactive element is a native `<input type="checkbox">`.
- Projected content is rendered in an associated native `<label>`.
- `aria-label`, `aria-labelledby`, `aria-describedby`, and `aria-invalid` are applied to the native input where needed.
- Checkbox groups use `role="group"` and are named by a sibling `DfLabel` through `aria-labelledby`.
- Use `DfFormField`, `DfLabel`, `DfHint`, and `DfError` for form validation and descriptions.
