# Form field

React equivalent of the Angular `df-form-field`, `df-label`, `df-hint` and `df-error` components.

A form field groups a label, a control, hints and errors. It links them together: control id and label `for`,
`aria-describedby` (visible errors, then hints), size, required and invalid state.

The form field does not own validation. Any form approach (controlled state, React 19 form actions, React Hook Form,
TanStack Form, Formik...) passes `invalid` and renders `DfError` conditionally from its own state.

## Usage

```tsx
import { DfError, DfFormField, DfHint, DfLabel } from '@design-factory/react/form-field';
import '@design-factory/react/form-field/styles.css';

<DfFormField required invalid={touched && !email}>
  <DfLabel infoTooltip="Used for booking confirmations">Email</DfLabel>
  <input value={email} onChange={(e) => setEmail(e.target.value)} onBlur={() => setTouched(true)} />
  {touched && !email && <DfError>Email is required</DfError>}
  <DfHint>Enter your professional email address</DfHint>
</DfFormField>;
```

DF controls (input, checkbox, radio, rating, slider, toggle...) and custom controls connect to the field with
`useDfFormFieldControl`.

## Examples

The examples below are the React version of the Angular e2e-app routes (`projects/angular/e2e-app/src/app/routes/form-field`)
and cover every proposed API.

`DfButton` already exists. There is no React input component yet (`DfInput`, `DfInputGroup` are proposed in #4029, which
will follow this PR). The examples use a regular `<input class="df-input">` connected with `useDfFormFieldControl`:

### Regular input

`TextInput` is application (or e2e-app) code, not an export of this package. It uses the same props as the `DfInput`
proposed in #4029, so replacing it with `DfInput` later only changes the import.

```tsx
import clsx from 'clsx';
import type { ComponentPropsWithRef } from 'react';
import { useDfFormFieldControl, type DfFormFieldSize } from '@design-factory/react/form-field';

interface TextInputProps extends Omit<ComponentPropsWithRef<'input'>, 'size' | 'required'> {
  size?: DfFormFieldSize;
  invalid?: boolean;
  required?: boolean;
}

export function TextInput({
  id,
  size,
  invalid,
  required,
  className,
  'aria-describedby': describedBy,
  ...props
}: TextInputProps) {
  const control = useDfFormFieldControl({ id, size, invalid, required, 'aria-describedby': describedBy });
  return (
    <input
      {...props}
      id={control.id}
      className={clsx(
        'df-input',
        control.size !== 'md' && `df-input-${control.size}`,
        control.invalid && 'df-input-invalid',
        className
      )}
      aria-required={control.required || undefined}
      aria-invalid={control.invalid || undefined}
      aria-describedby={control['aria-describedby']}
    />
  );
}
```

`ref`, `name`, `value`, `defaultValue`, `onChange` and `onBlur` go to the native `<input>`, which is what form libraries need.

### Validation with React state (`form-field.input.basic`)

Covers `DfFormField` `required` and `invalid`, several `DfError` and several `DfHint`.

```tsx
import { useState } from 'react';
import { DfButton } from '@design-factory/react/button';
import { DfError, DfFormField, DfHint, DfLabel } from '@design-factory/react/form-field';
import { TextInput } from './text-input'; // see "Regular input"

function validate(value: string) {
  if (!value) return 'required';
  if (value.length < 8 || value.length > 20) return 'length';
  if (!/^[a-z0-9]+$/i.test(value)) return 'pattern';
  return undefined;
}

export function FormFieldInputBasic() {
  const [value, setValue] = useState('');
  const [touched, setTouched] = useState(false);
  const error = touched ? validate(value) : undefined;

  return (
    <form
      className="form-layout"
      autoComplete="off"
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        setTouched(true);
      }}
    >
      <DfFormField required invalid={!!error}>
        <DfLabel>Mandatory field</DfLabel>
        <TextInput
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onBlur={() => setTouched(true)}
        />
        {error === 'required' && <DfError>Please provide the field.</DfError>}
        {error === 'length' && <DfError>Field must be between 8 and 20 characters long.</DfError>}
        {error === 'pattern' && <DfError>Field must contain only alphanumeric characters.</DfError>}
        <DfHint>Please fill out, must be 8-20 characters long.</DfHint>
        <DfHint>This is required to process your request.</DfHint>
      </DfFormField>
      <div>
        <DfButton type="submit">Submit</DfButton>
      </div>
    </form>
  );
}
```

Rendered DOM when the field is touched and empty (same as Angular):

```html
<div class="df-form-field">
  <div class="df-label-container">
    <label class="df-label" id="«r1»" for="«r0»">Mandatory field</label>
    <span class="df-label-mandatory-indicator" aria-hidden="true">*</span>
  </div>
  <input
    class="df-input df-input-invalid"
    id="«r0»"
    type="text"
    required
    aria-invalid="true"
    aria-describedby="«r2» «r3» «r4»"
  />
  <div class="df-form-field-feedback" aria-live="polite" aria-atomic="true">
    <div class="df-error" id="«r2»"><!-- error icon -->Please provide the field.</div>
    <div>
      <div class="df-hint" id="«r3»">Please fill out, must be 8-20 characters long.</div>
      <div class="df-hint" id="«r4»">This is required to process your request.</div>
    </div>
  </div>
</div>
```

### Horizontal layout and information tooltip (`form-field.input.horizontal`)

Covers `orientation`, `infoTooltip` and `infoAriaLabel`. The second field of the Angular route (search input group) uses
`DfInputGroup` from #4029.

```tsx
<DfFormField orientation="horizontal" invalid={!!error}>
  <DfLabel infoTooltip="Mandatory field has to be filled to proceed" infoAriaLabel="Show more information">
    Mandatory field
  </DfLabel>
  <TextInput type="text" value={value} onChange={(e) => setValue(e.target.value)} onBlur={() => setTouched(true)} />
  {error === 'required' && <DfError>Please provide the field.</DfError>}
  {error === 'pattern' && <DfError>Field must contain only alphanumeric characters.</DfError>}
  <DfHint>Please provide the field.</DfHint>
</DfFormField>
```

### Sizes (`form-field.input.sizes`, `label.sizes`)

`size` on `DfFormField` applies to the label and the control. A standalone `DfLabel` takes `size` and `required` directly.

```tsx
<DfFormField size="sm">
  <DfLabel infoTooltip="more info">Mandatory field</DfLabel>
  <TextInput type="text" />
  <DfHint>Please fill out, must be 8-20 characters long.</DfHint>
</DfFormField>

<DfLabel size="sm" required infoTooltip="bla" infoAriaLabel="bla">Small label</DfLabel>
<DfLabel required infoTooltip="bla" infoAriaLabel="bla">Medium label</DfLabel>
<DfLabel size="lg" required infoTooltip="bla" infoAriaLabel="bla">Large label</DfLabel>
```

### Labels without a form field (`label.associations`, `label.inference`, `label.click`, `label.tooltip`)

Covers `DfLabel` `htmlFor`, `id`, `required` and `size` outside a `DfFormField`. Without a common parent, React cannot
infer `required` and `size` from the control, so they are set on both sides.

```tsx
<DfLabel htmlFor="custom-input" required size="lg">Custom input</DfLabel>
<input type="text" id="custom-input" aria-required="true" />

<DfLabel htmlFor="small-required-input" id="small-required-label" required size="sm">Small inferred required</DfLabel>
<TextInput id="small-required-input" required size="sm" />

{/* required control without indicator: Angular [required]="false" */}
<DfLabel htmlFor="hidden-required-input" id="hidden-required-label">Required without indicator</DfLabel>
<TextInput id="hidden-required-input" required />

{/* native checkbox: clicking the label toggles it */}
<DfLabel htmlFor="click-checkbox">Native checkbox label</DfLabel>
<input id="click-checkbox" type="checkbox" />

<DfLabel
  htmlFor="tooltip-input"
  infoTooltip="Use the value shown on your travel document"
  infoAriaLabel="More information about travel document value"
>
  Travel document value
</DfLabel>
<TextInput id="tooltip-input" />
```

### Custom control (`label.associations` custom checkbox)

Covers `useDfFormFieldControl`, `labelAssociation: 'aria-labelledby'` and control-level `required`/`size`, inside and
outside a `DfFormField`.

```tsx
import { useId, useState, type ReactNode } from 'react';
import { useDfFormFieldControl, type DfFormFieldSize } from '@design-factory/react/form-field';

interface CustomCheckboxProps {
  required?: boolean;
  size?: DfFormFieldSize;
  'aria-labelledby'?: string;
  children: ReactNode;
}

export function CustomCheckbox({ required, size, 'aria-labelledby': ariaLabelledBy, children }: CustomCheckboxProps) {
  const [checked, setChecked] = useState(false);
  const contentId = useId();
  const control = useDfFormFieldControl({ required, size, labelAssociation: 'aria-labelledby' });
  const labelId = ariaLabelledBy ?? control.labelId;

  return (
    <div className={control.size === 'lg' ? 'checkbox checkbox-lg' : 'checkbox'} onClick={() => setChecked((v) => !v)}>
      <input
        type="checkbox"
        id={control.id}
        checked={checked}
        readOnly
        aria-required={control.required || undefined}
        aria-invalid={control.invalid || undefined}
        aria-labelledby={labelId ?? contentId}
        aria-describedby={[labelId ? contentId : undefined, control['aria-describedby']].filter(Boolean).join(' ') || undefined}
      />
      <div id={contentId}>{children}</div>
    </div>
  );
}

// Inside a field: the label gets no `for`, the checkbox references the label id.
<DfFormField size="lg">
  <DfLabel>Custom checkbox</DfLabel>
  <CustomCheckbox required>Do you accept the terms?</CustomCheckbox>
</DfFormField>

// Without a field: reference the label id explicitly.
<DfLabel id="terms-label" required size="lg">Custom checkbox</DfLabel>
<CustomCheckbox aria-labelledby="terms-label" required size="lg">Do you accept the terms?</CustomCheckbox>
```

### App-provided ids

Every generated id can be replaced, for example to use ids generated by a form library (Conform `id`, `errorId`,
`descriptionId`):

```tsx
<DfFormField invalid={!fields.message.valid}>
  <DfLabel id="message-label">Message</DfLabel>
  <TextInput id={fields.message.id} name={fields.message.name} />
  {!fields.message.valid && <DfError id={fields.message.errorId}>{fields.message.errors}</DfError>}
  <DfHint id={fields.message.descriptionId}>The message you want to send</DfHint>
</DfFormField>
```

## Form libraries

The form field does not depend on any form library. The integration is the same for all of them:

1. Pass the field value and events (`name`, `value`, `onChange`, `onBlur`, `ref`) to the control.
2. Pass the field state to `DfFormField` `invalid` (and `required`).
3. Render `DfError` from the field error.

The examples below implement the `form-field.input.basic` field with the three most used form libraries.

### React Hook Form

`mode: 'onTouched'` validates on first blur, like Angular touched-invalid errors. Forward `ref` so React Hook Form can
focus the first invalid field on submit.

```tsx
import { Controller, useForm } from 'react-hook-form';

export function RhfExample() {
  const { control, handleSubmit } = useForm({ mode: 'onTouched', defaultValues: { textField: '' } });

  return (
    <form className="form-layout" autoComplete="off" noValidate onSubmit={handleSubmit(console.log)}>
      <Controller
        name="textField"
        control={control}
        rules={{ required: true, minLength: 8, maxLength: 20, pattern: /^[a-z0-9]+$/i }}
        render={({ field, fieldState: { invalid, error } }) => (
          <DfFormField required invalid={invalid}>
            <DfLabel>Mandatory field</DfLabel>
            <TextInput type="text" {...field} />
            {error?.type === 'required' && <DfError>Please provide the field.</DfError>}
            {(error?.type === 'minLength' || error?.type === 'maxLength') && (
              <DfError>Field must be between 8 and 20 characters long.</DfError>
            )}
            {error?.type === 'pattern' && <DfError>Field must contain only alphanumeric characters.</DfError>}
            <DfHint>Please fill out, must be 8-20 characters long.</DfHint>
            <DfHint>This is required to process your request.</DfHint>
          </DfFormField>
        )}
      />
      <div>
        <DfButton type="submit">Submit</DfButton>
      </div>
    </form>
  );
}
```

With messages in `rules` (`required: 'Please provide the field.'`), a single `{error && <DfError>{error.message}</DfError>}`
is enough.

### TanStack Form

Validators return the error messages. `onBlur` validation shows errors after the first blur.

```tsx
import { useForm } from '@tanstack/react-form';

export function TanStackExample() {
  const form = useForm({ defaultValues: { textField: '' }, onSubmit: ({ value }) => console.log(value) });

  return (
    <form
      className="form-layout"
      autoComplete="off"
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        void form.handleSubmit();
      }}
    >
      <form.Field
        name="textField"
        validators={{
          onBlur: ({ value }) =>
            !value
              ? 'Please provide the field.'
              : value.length < 8 || value.length > 20
                ? 'Field must be between 8 and 20 characters long.'
                : !/^[a-z0-9]+$/i.test(value)
                  ? 'Field must contain only alphanumeric characters.'
                  : undefined
        }}
      >
        {(field) => (
          <DfFormField required invalid={!field.state.meta.isValid}>
            <DfLabel>Mandatory field</DfLabel>
            <TextInput
              type="text"
              name={field.name}
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)}
              onBlur={field.handleBlur}
            />
            {field.state.meta.errors.map((message) => (
              <DfError key={message}>{message}</DfError>
            ))}
            <DfHint>Please fill out, must be 8-20 characters long.</DfHint>
            <DfHint>This is required to process your request.</DfHint>
          </DfFormField>
        )}
      </form.Field>
      <div>
        <DfButton type="submit">Submit</DfButton>
      </div>
    </form>
  );
}
```

Apps using `createFormHook` can pre-bind a DF field component once and reuse it:

```tsx
import { createFormHook, createFormHookContexts } from '@tanstack/react-form';

const { fieldContext, formContext, useFieldContext } = createFormHookContexts();

function DfTextField({ label, hint, required }: { label: string; hint?: string; required?: boolean }) {
  const field = useFieldContext<string>();
  return (
    <DfFormField required={required} invalid={!field.state.meta.isValid}>
      <DfLabel>{label}</DfLabel>
      <TextInput
        name={field.name}
        value={field.state.value}
        onChange={(e) => field.handleChange(e.target.value)}
        onBlur={field.handleBlur}
      />
      {field.state.meta.errors.map((message) => (
        <DfError key={message}>{message}</DfError>
      ))}
      {hint && <DfHint>{hint}</DfHint>}
    </DfFormField>
  );
}

export const { useAppForm } = createFormHook({
  fieldContext,
  formContext,
  fieldComponents: { DfTextField },
  formComponents: {}
});

// <form.AppField name="textField" children={(field) => <field.DfTextField label="Mandatory field" required />} />
```

### Formik

```tsx
import { Form, Formik, useField } from 'formik';

function validateTextField(value: string) {
  if (!value) return 'Please provide the field.';
  if (value.length < 8 || value.length > 20) return 'Field must be between 8 and 20 characters long.';
  if (!/^[a-z0-9]+$/i.test(value)) return 'Field must contain only alphanumeric characters.';
  return undefined;
}

function TextField() {
  const [field, meta] = useField({ name: 'textField', validate: validateTextField });
  const invalid = meta.touched && !!meta.error;
  return (
    <DfFormField required invalid={invalid}>
      <DfLabel>Mandatory field</DfLabel>
      <TextInput type="text" {...field} />
      {invalid && <DfError>{meta.error}</DfError>}
      <DfHint>Please fill out, must be 8-20 characters long.</DfHint>
      <DfHint>This is required to process your request.</DfHint>
    </DfFormField>
  );
}

export function FormikExample() {
  return (
    <Formik initialValues={{ textField: '' }} onSubmit={console.log}>
      <Form className="form-layout" autoComplete="off" noValidate>
        <TextField />
        <div>
          <DfButton type="submit">Submit</DfButton>
        </div>
      </Form>
    </Formik>
  );
}
```

### React 19 form actions (no library)

Uncontrolled control with `name`, errors returned by the action:

```tsx
import { useActionState } from 'react';

async function submit(_previous: { error?: string }, formData: FormData) {
  return { error: validateTextField(String(formData.get('textField') ?? '')) };
}

export function ActionExample() {
  const [state, action] = useActionState(submit, {});
  return (
    <form className="form-layout" action={action} noValidate>
      <DfFormField required invalid={!!state.error}>
        <DfLabel>Mandatory field</DfLabel>
        <TextInput type="text" name="textField" />
        {state.error && <DfError>{state.error}</DfError>}
        <DfHint>Please fill out, must be 8-20 characters long.</DfHint>
      </DfFormField>
      <div>
        <DfButton type="submit">Submit</DfButton>
      </div>
    </form>
  );
}
```

## API

### `DfFormField`

Renders a `div.df-form-field`. `DfError` and `DfHint` direct children are moved into the
`div.df-form-field-feedback` live region (`aria-live="polite"`, `aria-atomic="true"`), errors first.

| Prop          | Type                         | Default      | Description                                                          |
| ------------- | ---------------------------- | ------------ | -------------------------------------------------------------------- |
| `orientation` | `'horizontal' \| 'vertical'` | `'vertical'` | Layout of the field.                                                 |
| `size`        | `'sm' \| 'md' \| 'lg'`       | `'md'`       | Size of the label and control, unless they define their own `size`.  |
| `required`    | `boolean`                    | `false`      | Mandatory indicator on the label and `aria-required` on the control. |
| `invalid`     | `boolean`                    | `false`      | `aria-invalid` and invalid styles on the control.                    |
| `children`    | `ReactNode`                  | -            | One `DfLabel`, one control, any number of `DfError` and `DfHint`.    |
| `ref`, other  | native `div` props           | -            | Forwarded to the root element.                                       |

### `DfLabel`

Renders a `div.df-label-container` with a `<label class="df-label">`, the mandatory indicator
(`span.df-label-mandatory-indicator`, `aria-hidden`) and the optional information icon (`span.df-label-info-tooltip-icon`, `role="button"`, focusable). The tooltip popup on
hover/focus uses `DfTooltip` with the label size and the configured default placement.

| Prop            | Type                   | Default              | Description                                                                       |
| --------------- | ---------------------- | -------------------- | --------------------------------------------------------------------------------- |
| `id`            | `string`               | generated            | Id of the `<label>`.                                                              |
| `htmlFor`       | `string`               | field control id     | Id of the labelled control. Not rendered when the control uses `aria-labelledby`. |
| `required`      | `boolean`              | field `required`     | Shows the mandatory indicator.                                                    |
| `size`          | `'sm' \| 'md' \| 'lg'` | field `size`, `'md'` | Size of the label.                                                                |
| `infoTooltip`   | `string`               | -                    | Information tooltip text shown on hover or focus. No icon when not set.           |
| `infoAriaLabel` | `string`               | `'More information'` | Accessible name of the information icon.                                          |
| `ref`, other    | native `label` props   | -                    | Forwarded to the `<label>` element.                                               |

Outside a `DfFormField`, set `htmlFor`, `required` and `size` explicitly.

### `DfHint`

Renders a `div.df-hint`, referenced by the control `aria-describedby`.

| Prop         | Type               | Default   | Description                    |
| ------------ | ------------------ | --------- | ------------------------------ |
| `id`         | `string`           | generated | Id of the hint.                |
| `ref`, other | native `div` props | -         | Forwarded to the hint element. |

### `DfError`

Renders a `div.df-error` with the error icon, referenced by the control `aria-describedby`. Visible when rendered:
render it conditionally from your form state.

| Prop         | Type               | Default   | Description                     |
| ------------ | ------------------ | --------- | ------------------------------- |
| `id`         | `string`           | generated | Id of the error.                |
| `ref`, other | native `div` props | -         | Forwarded to the error element. |

### `useDfFormFieldControl(options?)`

Connects a control to its enclosing `DfFormField`. Options take precedence over the field values. Works outside a
`DfFormField` with the options only.

| Option             | Type                         | Default          | Description                                                                          |
| ------------------ | ---------------------------- | ---------------- | ------------------------------------------------------------------------------------ |
| `id`               | `string`                     | generated        | Id of the control element.                                                           |
| `required`         | `boolean`                    | field `required` | Required state.                                                                      |
| `invalid`          | `boolean`                    | field `invalid`  | Invalid state.                                                                       |
| `size`             | `'sm' \| 'md' \| 'lg'`       | field `size`     | Size.                                                                                |
| `aria-describedby` | `string`                     | -                | Ids added before the field error and hint ids.                                       |
| `labelAssociation` | `'for' \| 'aria-labelledby'` | `'for'`          | `'for'`: label gets `htmlFor`. `'aria-labelledby'`: control references the label id. |

Returns `{ id, labelId, required, invalid, size, 'aria-describedby' }` to apply on the control element.

### Types

`DfFormFieldProps`, `DfLabelProps`, `DfHintProps`, `DfErrorProps`, `DfFormFieldSize`, `DfFormFieldOrientation`,
`DfFormFieldControlOptions`, `DfFormFieldControlState`.

## ADR

- Implement the form field as standalone React components sharing state through context; do not use
  `@design-factory/core`.
- The form field does not own validation: the app (or its form library) passes `invalid` and renders `DfError`
  conditionally. No form library dependency or adapter.
- `DfError` and `DfHint` must be direct children of `DfFormField` so that their ids are known while rendering
  (`aria-describedby` is correct on the first render, including SSR). The same applies to `DfLabel` for the `labelId`
  returned by `useDfFormFieldControl`.
- Controls connect with `useDfFormFieldControl`. When a control overrides `id`, `required`, `size` or uses
  `labelAssociation: 'aria-labelledby'`, the label is updated after the first render.
- `required` maps to `aria-required="true"` on the control, not native `required`, like Angular (no browser validation
  popup).
- Outside a `DfFormField`, `DfLabel` does not infer `required` and `size` from the control: set them explicitly.
- Until `DfInput` exists (#4029), examples and e2e routes use a regular `<input class="df-input">` wired with
  `useDfFormFieldControl`.
- `infoTooltip` uses `DfTooltip` on the information icon, with the label size and the configured tooltip defaults.
