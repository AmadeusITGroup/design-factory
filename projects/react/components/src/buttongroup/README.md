# Button Group

## API

```tsx
import { DfButton } from '@design-factory/react/button';
import {
  DfButtonGroup,
  DfCheckboxButton,
  DfCheckboxButtonGroup,
  DfRadioButton,
  DfRadioButtonGroup
} from '@design-factory/react/buttongroup';

<DfButtonGroup aria-label="File actions">
  <DfButton appearance="solid">Save</DfButton>
  <DfButton href="/files">Browse</DfButton>
</DfButtonGroup>;

<DfCheckboxButtonGroup aria-label="Text styles" spaced>
  <DfCheckboxButton defaultChecked>Bold</DfCheckboxButton>
  <DfCheckboxButton>Italic</DfCheckboxButton>
</DfCheckboxButtonGroup>;

<DfRadioButtonGroup aria-label="Sort by" defaultValue="name">
  <DfRadioButton value="name">Name</DfRadioButton>
  <DfRadioButton value="date">Date</DfRadioButton>
</DfRadioButtonGroup>;
```

### `DfButtonGroup`

- Give the group an accessible name with `aria-label` or `aria-labelledby`.
- Use `DfButton` children for buttons and links. Set `disabled` on each item that must be disabled.
- Set `size` to `sm`, `md` or `lg`. The default is `md`. Set `mirror` on an inverse surface. Set
  `orientation="vertical"` to stack the buttons. The default is `horizontal`.
- Set `appearance` to `solid` or `outline`. The default is `outline`. A button can override it with an explicit
  `solid` or `outline` appearance. The group sets button size, mirror and a primary variant. The group does not
  support text appearance or transparency.
- The group has no selection state. The root is a `div` with `role="group"`. Native div props and the ref apply to the root.

### `DfCheckboxButtonGroup` and `DfCheckboxButton`

- Use `DfCheckboxButton` children. Each option is a native checkbox with a visible label from its children.
- The group uses the same layout props as `DfButtonGroup`, but defaults to `solid` and inherits its size from
  `DfFormField` when present. The `spaced` prop adds gaps. It defaults to `false`.
- The group can get its label and feedback description from `DfFormField`. Otherwise, name it with an ARIA label.
- Control each item with `checked` and `onCheckedChange`, or set `defaultChecked` for uncontrolled use. The default
  is unchecked. Set `disabled` on the item. The group has no select-all or shared checked state.
- As with `DfCheckbox`, `className` and `style` apply to the option wrapper. The ref, other native input props and
  `onBlur` apply to the input. The group supplies the option size. There is no `indeterminate` prop.

### `DfRadioButtonGroup` and `DfRadioButton`

- Use `DfRadioButton` children with distinct values. The group compares values with strict equality. Do not use
  `undefined` as an option value.
- The group has the same selection, naming, validation and focus API as `DfRadioGroup`. Use `value` and
  `onValueChange` for controlled use. Pass `value={undefined}` for no selection. Omit `value` for uncontrolled use.
  Set `defaultValue` to select an option initially. Set `disabled` on the group or on an individual item.
- Set `appearance` (`solid` by default), `mirror`, `orientation` or `spaced` as for the checkbox button group.
  Size comes from `size`, the form field or `md`.
- The group renders a `div` with `role="radiogroup"`. Name it with an ARIA label or a `DfFormField` label. A ref
  exposes the existing `DfRadioGroupHandle`. Its `focus()` method focuses the checked enabled radio or the first
  enabled radio.
- Each option renders a native radio input with the group name. Its ref targets the input. As with `DfRadio`,
  `className` and `style` apply to the option wrapper. Option values are React state, not native submitted values.

## ADR

- **API:** Use the five components and props described above. Keep selection on each checkbox and on the radio group
  only. Use native buttons, links, checkboxes and radios. Do not add roving focus to action or checkbox groups.
- **Forms:** Follow DF Checkbox and Radio. Checkbox buttons support `required` and `invalid`, but not
  `indeterminate`. Use React state for radio selection and validation. Do not serialize generic radio values or add
  native radio constraint validation.
- **Disabled state and refs:** Disable individual action and checkbox items. A radio group can disable all its
  options. Use DOM refs for action and checkbox group roots and for option inputs. Use
  `DfRadioGroupHandle` for the radio group.
- **Entry point:** Export all five components from `@design-factory/react/buttongroup`.
- **Dropdown:** Do not add a dependency on Dropdown. Add and verify the dropdown example in the Dropdown PR.
- **Implementation:** Use standalone React with private context, the existing control behavior, and shared styles.
  Do not use a `@design-factory/core` widget.
