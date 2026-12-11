# Form Field

## API

Import the standalone exports from `@design-factory/angular/form-field`.

```html
<df-form-field>
  <df-label>Label</df-label>
  <input dfInput type="text" [formControl]="control" />
  <df-hint>Hint text</df-hint>
  <df-error on="required">This field is required</df-error>
</df-form-field>
```

```html
<!-- minimal form field -->
<df-form-field>
  <df-label>Email</df-label>
  <input dfInput [(ngModel)]="email" required />
</df-form-field>
```

```html
<!-- with Signal Forms -->
<form [formRoot]="form">
  <df-form-field>
    <df-label>Email</df-label>
    <input dfInput [formField]="form.email" />
    <df-error on="required">Email is required</df-error>
    <df-hint>Enter your email address</df-hint>
  </df-form-field>
</form>
```

```ts
private readonly model = signal({ email: '' });
readonly form = form(this.model, (schemaPath) => {
  required(schemaPath.email);
});
```

```ts
// standalone imports
imports: [DfFormField, DfLabel, DfHint, DfError, DfInput];
```

### Label

`DfLabel` can be used inside a `DfFormField` or as a standalone label associated with a form field control.

```ts
import { DfLabel } from '@design-factory/angular/form-field';
```

```html
<!-- label associated through its parent form field -->
<df-form-field size="lg">
  <df-label
    id="email-label"
    infoTooltip="We use your email to send account notifications"
    infoAriaLabel="More information about the email field"
  >
    Email
  </df-label>
  <input dfInput type="email" [formControl]="emailControl" />
</df-form-field>

<!-- standalone label associated by control ID -->
<df-label for="custom-input" size="sm">Search</df-label>
<input id="custom-input" />

<!-- standalone label associated with a DF form field control instance -->
<df-label [for]="usernameInput()">Username</df-label>
<input dfInput required />
```

```ts
readonly usernameInput = viewChild.required(DfInput);
```

| Input           | Type                           | Default                     | Description                                                                                                    |
| --------------- | ------------------------------ | --------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `id`            | `string`                       | Generated `dfId-[number]`   | ID applied to the native `<label>`.                                                                            |
| `for`           | `string \| DfFormFieldControl` | Parent form field's control | Associates the label with a control ID or a DF form field control instance.                                    |
| `required`      | `boolean`                      | Associated control's value  | Shows or hides the decorative mandatory indicator. An explicit value overrides the associated control's state. |
| `size`          | `'sm' \| 'md' \| 'lg'`         | Associated control's size   | Sets the label and tooltip icon size. A standalone label without an associated control defaults to `md`.       |
| `infoTooltip`   | `string`                       | `undefined`                 | Adds a focusable information icon and uses the value as its tooltip content.                                   |
| `infoAriaLabel` | `string`                       | `undefined`                 | Accessible name for the information icon. Set this whenever `infoTooltip` is provided.                         |

Clicking a label associated through `for` activates or focuses the native control according to standard `<label>`
behavior. Controls that do not support native `for` association use the label ID through their own accessible-name
relationship instead.

The mandatory indicator is inferred from the associated control, including required validators from reactive and Signal
Forms. Override it locally when the visible indicator must differ from the control state:

```html
<df-form-field>
  <df-label [required]="false">Required field without an indicator</df-label>
  <input dfInput [formControl]="requiredControl" />
</df-form-field>

<df-label for="external-control" required>Required standalone field</df-label>
<input id="external-control" dfInput />
```

```html
<!-- with hints and errors -->
<df-form-field>
  <df-label>Username</df-label>
  <input dfInput [formControl]="usernameControl" />
  <df-error on="required">Username is required</df-error>
  <df-error on="minlength">Must be at least 3 characters</df-error>
  <df-hint>Choose a unique username</df-hint>
</df-form-field>

<!-- multiple error codes on a single error -->
<df-form-field>
  <df-label>Password</df-label>
  <input dfInput type="password" [formControl]="passwordControl" />
  <df-error on="required minlength">Password is too short or missing</df-error>
</df-form-field>

<!-- always-visible error (no `on` error codes) / controlled by user -->
<df-form-field>
  <df-label>Field</df-label>
  <input dfInput [formControl]="control" />
  <df-error>Something went wrong</df-error>
</df-form-field>
```

## Notes

- Errors are only shown when the control is **touched and invalid**, preventing premature error display before user interaction.
- Works with `ReactiveFormsModule` (`[formControl]`), `FormsModule` (`[(ngModel)]`), and Signal Forms (`[formRoot]` with `[formField]`).
- Each `df-hint` and `df-error` gets an auto-generated `id` used for `aria-describedby` association. Custom IDs can be provided via the `[id]` input.
- The mandatory indicator is `aria-hidden="true"` (decorative only).
- `DfError` renders an icon (`df-icon` with `fal fa-circle-minus`) alongside the error message.

## ADR

- `df-form-field` is a container component that composes a label, control, hints, and errors.
- The control must extend `DfFormFieldControl` (e.g. `DfInput`). It is projected as content and queried via `contentChild.required(DfFormFieldControl)`.
- `df-label` renders inside a `<label>` element whose `for` attribute is bound to the control's `id`.
- A mandatory indicator (`*`) is shown automatically when a label is present and the control is required. The label's
  `required` input can override the inferred state.
- `df-error` supports conditional display via `on`. When `on` is set, the error is only shown when the control is touched, invalid, and exposes at least one matching validation error code. Codes are resolved from the attached Angular forms control while its status is `INVALID`. When `on` is empty, the error is always visible.
- `on` accepts both an array and a space-separated string (e.g. `"required minlength"`).
- `aria-describedby` on the control is automatically populated with IDs from visible errors followed by hints.
- Error and hint announcements use `aria-live="polite"` and `aria-atomic="true"`.
- Signal Forms are supported by wrapping controls in a `[formRoot]` form and binding the control with `[formField]`. Angular provides a compatibility `NgControl` for that binding, so required state, touched-invalid state, conditional `DfError` code matching, and `aria-describedby` association use the same form-field integration path as Reactive Forms and `ngModel`.
