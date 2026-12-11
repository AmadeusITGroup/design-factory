# Radio

## API

```tsx
import { useState } from 'react';
import { DfError, DfFormField, DfLabel } from '@design-factory/react/form-field';
import { DfRadio, DfRadioGroup } from '@design-factory/react/radio';

type PaymentMethod = 'card' | 'transfer';

function PaymentMethodField() {
  const [value, setValue] = useState<PaymentMethod>();
  const [touched, setTouched] = useState(false);
  const invalid = touched && value === undefined;

  return (
    <DfFormField size="lg" required invalid={invalid}>
      <DfLabel>Payment method</DfLabel>
      <DfRadioGroup name="payment" value={value} onValueChange={setValue} onBlur={() => setTouched(true)}>
        <DfRadio value="card">Credit card</DfRadio>
        <DfRadio value="transfer">Bank transfer</DfRadio>
      </DfRadioGroup>
      {invalid && <DfError>Select a payment method.</DfError>}
    </DfFormField>
  );
}

<DfRadioGroup aria-label="Delivery" defaultValue="standard">
  <DfRadio value="standard">Standard</DfRadio>
  <DfRadio value="express" disabled>
    Express
  </DfRadio>
</DfRadioGroup>;
```

### `DfRadioGroup`

- Use `value` and `onValueChange` for controlled selection. Pass `value={undefined}` for no selection.
- Omit `value` for uncontrolled selection. Set `defaultValue` to select an option initially.
- Set `name` to share a specific native input name across the group. Otherwise, the group generates a name.
- Set `disabled` to disable all options. Set `size` to `sm`, `md` or `lg` to size the group.
- Put the group in a `DfFormField` with a `DfLabel`, or provide `aria-label` or `aria-labelledby`.
- If `size`, `required` or `invalid` is not set, the group uses the form field's state. Without a form field,
  the defaults are `md`, `false` and `false`. The group adds the field's feedback IDs to `aria-describedby`.
- `required` sets `aria-required` on the group. It does not enable browser constraint validation.
  Use your form state to control validation and read the selected value from the group.
- Use `onBlur` to mark a field as touched. It runs when a radio loses focus, including when focus moves to
  another radio in the group.
- The group renders a `div` with `role="radiogroup"`. Native div props such as `id`, `className` and `style` apply
  to the group. A ref exposes `DfRadioGroupHandle.focus(options?)`. It focuses the selected enabled radio or the first
  enabled radio. It does nothing if there is no enabled radio or the group is disabled.

### `DfRadio`

- Use each option inside a `DfRadioGroup`. Give each option a distinct `value`. Values can have any type except
  `undefined`. The group uses strict equality (`===`) to match values. Object values must have the same reference.
- Pass the visible label as `children`. For an option without a visible label, set `aria-label` or `aria-labelledby`.
- Set `disabled` to disable only this option. The group controls the checked state, shared name and size.
- The ref, `id` and input ARIA attributes apply to the native radio input. The option generates an ID if you do
  not set one. `className` and `style` apply to the option wrapper.
- The group uses the option value in React state. It does not serialize it as the native input's form value.

## ADR

- **Option values:** Use generic values and compare them with strict equality (`===`). Pass `value={undefined}` for no
  selection in controlled use. Omit `value` for uncontrolled use.
- **Group ref:** Expose a focus handle, not the group DOM element. Focus the selected enabled radio or the first enabled
  radio.
- **Touched state:** Use React `onBlur`. A radio blur marks the field as touched, even when focus moves to another radio
  in the group.
- **Validation and forms:** Keep the Angular behavior. Use React state for selection and validation. Set `aria-required`
  on the group without enabling native constraint validation. Do not serialize option values as native input values.
- **Implementation:** Use standalone React with private group context and the shared radio styles. Use native radio
  inputs with a shared name for keyboard interaction. No `@design-factory/core` widget is needed.
