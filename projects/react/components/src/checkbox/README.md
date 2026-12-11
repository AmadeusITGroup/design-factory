# Checkbox

## API

```tsx
import { DfCheckbox, DfCheckboxGroup, DfCheckboxGroupParent } from '@design-factory/react/checkbox';
import { DfFormField, DfHint, DfLabel } from '@design-factory/react/form-field';

<DfCheckbox name="terms" required checked={accepted} onCheckedChange={setAccepted}>
  Accept the terms
</DfCheckbox>;

<DfFormField size="sm">
  <DfLabel>Notifications</DfLabel>
  <DfCheckboxGroup>
    <DfCheckboxGroupParent>Select all</DfCheckboxGroupParent>
    <DfCheckbox name="notifications" value="product" defaultChecked>
      Product news
    </DfCheckbox>
    <DfCheckbox name="notifications" value="service">
      Service updates
    </DfCheckbox>
  </DfCheckboxGroup>
  <DfHint>Choose all that apply.</DfHint>
</DfFormField>;
```

### `DfCheckbox`

`DfCheckbox` renders a native checkbox and a native label. Click the label to toggle the checkbox.

| Prop                 | Type                         | Default                       | Description                                                                                                                            |
| -------------------- | ---------------------------- | ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `checked`            | `boolean`                    | —                             | Sets the checked state from the application.                                                                                           |
| `defaultChecked`     | `boolean`                    | `false`                       | Sets the initial checked state when the checkbox is uncontrolled.                                                                      |
| `onCheckedChange`    | `(checked: boolean) => void` | —                             | Receives the new state after a user toggle or a select-all change.                                                                     |
| `indeterminate`      | `boolean`                    | `false`                       | Shows the mixed state without changing the checked value. A user change clears the mixed state.                                        |
| `size`               | `'sm' \| 'md' \| 'lg'`       | Field size or `'md'`          | Sets the size of the checkbox and its label.                                                                                           |
| `required`           | `boolean`                    | Field state or `false`        | Sets native `required`. The field label shows the mandatory indicator if present. Otherwise, the checkbox label shows it.              |
| `invalid`            | `boolean`                    | Field state or `false`        | Applies the invalid style and `aria-invalid`. An invalid group also marks its options as invalid.                                      |
| `disabled`           | `boolean`                    | `false`                       | Disables the native checkbox. A disabled group also disables its options.                                                              |
| `children`           | `ReactNode`                  | —                             | Supplies content for the native label. Do not include another label.                                                                   |
| `id`                 | `string`                     | Field control ID or generated | Sets the ID of the input. Each group checkbox has its own ID.                                                                          |
| `aria-label`         | `string`                     | —                             | Supplies the full accessible name when there is no visible label.                                                                      |
| `aria-labelledby`    | `string`                     | —                             | Sets the IDs that name the checkbox. When not set, a sibling `DfLabel` in the form field adds its text before the checkbox label text. |
| `aria-describedby`   | `string`                     | —                             | Adds description IDs before the visible field error and hint IDs.                                                                      |
| `className`, `style` | Native props                 | —                             | Apply to the checkbox root.                                                                                                            |
| `ref`, other props   | Native input props           | —                             | Apply to the input. Use `ref.current?.focus()` to set focus. Use `onBlur` to track touch.                                              |

Use `name`, `value`, and `form` for native form submission. Only checked and enabled inputs submit a value. If
`value` is not set, the browser submits `"on"`. The `value` prop does not control the checked state. There is no
read-only mode.

### `DfCheckboxGroup` and `DfCheckboxGroupParent`

Put a `DfLabel` next to the group in a `DfFormField`. The label names the group, not each option. Outside a form
field, name the group with `aria-labelledby` or `aria-label`.

| Group prop         | Type             | Default                | Description                                                                                                       |
| ------------------ | ---------------- | ---------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `children`         | `ReactNode`      | —                      | Supplies direct `DfCheckbox` children and one optional `DfCheckboxGroupParent` before them.                       |
| `size`             | `DfCheckboxSize` | Field size or `'md'`   | Sets the group size and the size of its associated `DfLabel`. Options still use their own or the form-field size. |
| `disabled`         | `boolean`        | `false`                | Disables all options and the select-all checkbox.                                                                 |
| `required`         | `boolean`        | Field state or `false` | Shows the required mark on the field label. The application validates the group.                                  |
| `invalid`          | `boolean`        | Field state or `false` | Marks the group, options and select-all checkbox as invalid.                                                      |
| `ref`, other props | Native div props | —                      | Apply to the group container. Use `onBlur` to track blur events from its checkboxes.                              |

`DfCheckboxGroupParent` takes only `children` for its label. The group checks it when all options are checked and
shows it as mixed when only some are checked. Select-all updates all options, including individually disabled
options. A disabled group blocks all interaction. Keep checked state on each option. The group has no value model
and does not submit a separate value.

For aggregate validation, set `invalid` from application state and render a `DfError` in the enclosing
`DfFormField` when necessary. The group does not set `aria-required` on its `role="group"` container.

### Types

`DfCheckboxProps`, `DfCheckboxSize`, `DfCheckboxGroupProps`, `DfCheckboxGroupParentProps`.

## ADR

- Use a separate `indeterminate` flag for the mixed state. Clear it when the user changes the checkbox.
- Keep checked state on each checkbox. Do not add a group value model.
- For a required group, show the required mark on the field label. The application validates the group. Do not set
  `aria-required` on `role="group"`. Use native `required` on an individual checkbox.
- Select-all updates all options, including individually disabled options, as Angular does. A disabled group
  blocks all interaction.
- For a single checkbox in a form field, join the text of `DfLabel` and the checkbox's `children` in the accessible
  name, unless the application supplies an explicit name. In a group, `DfLabel` names the group only.
- During implementation, replace the Angular-only `df-checkbox` and `df-form-field` tag locators in the shared e2e
  specs with shared class locators. Keep all assertions.
- Implement Checkbox in standalone React. Do not use `@design-factory/core`.
