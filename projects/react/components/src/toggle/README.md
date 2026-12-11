# Toggle

## API

```tsx
import { DfToggle } from '@design-factory/react/toggle';
import { DfFormField, DfLabel } from '@design-factory/react/form-field';

// controlled
<DfToggle checked={connected} onCheckedChange={setConnected} aria-label="Connection">
  {connected ? 'On' : 'Off'}
</DfToggle>;

// uncontrolled, no content
<DfToggle defaultChecked aria-label="Connection" />;

// in a form field: the label gives the accessible name, the size is inherited
<DfFormField size="lg">
  <DfLabel>Connection</DfLabel>
  <DfToggle checked={connected} onCheckedChange={setConnected}>
    {connected ? 'Enabled' : 'Disabled'}
  </DfToggle>
</DfFormField>;

// standalone label: set the size on both
<DfLabel id="connection-label" size="lg">Connection</DfLabel>
<DfToggle size="lg" aria-labelledby="connection-label" checked={connected} onCheckedChange={setConnected}>
  {connected ? 'Enabled' : 'Disabled'}
</DfToggle>;

// Native form submission
<form id="settings">
  <DfToggle form="settings" name="notifications" value="enabled" defaultChecked aria-label="Notifications" />
</form>;
```

`DfToggle` renders:

```html
<div class="df-toggle df-toggle-sm|df-toggle-lg">
  <input
    type="checkbox"
    role="switch"
    class="df-toggle-input"
    id="…"
    aria-labelledby="…"
    aria-describedby="«content id» «aria-describedby prop» «field error and hint ids»"
  />
  <div class="df-toggle-content" id="«content id»">«children»</div>
</div>
```

| Prop                 | Type                         | Default                     | Description                                                                                    |
| -------------------- | ---------------------------- | --------------------------- | ---------------------------------------------------------------------------------------------- |
| `checked`            | `boolean`                    | -                           | Controlled checked state.                                                                      |
| `defaultChecked`     | `boolean`                    | `false`                     | Initial checked state when uncontrolled. A native form reset restores it.                      |
| `onCheckedChange`    | `(checked: boolean) => void` | -                           | Called when the user turns the toggle on or off.                                               |
| `onChange`           | native input change event    | -                           | Native checkbox change event.                                                                  |
| `size`               | `'sm' \| 'md' \| 'lg'`       | `DfFormField` size, `'md'`  | Size of the switch and its content.                                                            |
| `required`           | `boolean`                    | `DfFormField` `required`    | Shows the mandatory indicator on the field label only.                                         |
| `children`           | `ReactNode`                  | -                           | Content next to the switch, typically the on/off state text. Clicking it toggles the switch.   |
| `id`                 | `string`                     | field control id, generated | Id of the `<input>`.                                                                           |
| `aria-label`         | `string`                     | -                           | Complete accessible name. Use when no visible label exists.                                    |
| `aria-labelledby`    | `string`                     | `DfFormField` label id      | Ids of the labelling elements.                                                                 |
| `aria-describedby`   | `string`                     | -                           | Added after the content id and before the field error and hint ids.                            |
| `className`, `style` | -                            | -                           | Applied to the root `.df-toggle` element.                                                      |
| `ref`, other         | native `input` props         | -                           | Forwarded to the `<input>`, including `name`, `value`, `form`, `disabled` and native handlers. |

### Forms

`DfToggle` renders a native checkbox, so it works with any form approach without an adapter:

| Need                          | Use                                                                     |
| ----------------------------- | ----------------------------------------------------------------------- |
| Value                         | `checked` + `onCheckedChange`, or `defaultChecked` + `name`             |
| Native form data              | `name`, `value`, `form`. A native form reset restores `defaultChecked`. |
| Touched                       | `onBlur`                                                                |
| Focus                         | `ref` to the `<input>`                                                  |
| Disabled                      | `disabled`                                                              |
| Label, size, hints and errors | `DfFormField` and `DfLabel` from `@design-factory/react/form-field`     |

### Interaction

- **Space** toggles. **Tab** / **Shift+Tab** move the focus. A disabled toggle is not focusable and ignores all input.
- Clicking the switch or the content toggles it. Clicking the `DfLabel` does **not**: the label is associated through
  `aria-labelledby`, not `htmlFor`, like Angular.

### Types

`DfToggleProps`, `DfToggleSize`.

## ADR

- Standalone React implementation. `@design-factory/core` has no toggle widget, and the behavior is a native checkbox.
- `className` and `style` apply to the root; all other native input props and `ref` apply to the `<input>`.
- `onCheckedChange` complements the native `onChange` event rather than replacing it.
- `required` drives only the `DfLabel` mandatory indicator, matching Angular. It does not add `required` or ARIA validity attributes to the input.
- `name`, `value` and `form` are forwarded to the input for native form submission.
- The root is a `div`; content clicks are forwarded to the internal checkbox input.
- The `signal-forms` e2e route shows the React state integration (`checked`, `onCheckedChange`, `onBlur`, `disabled`, `ref`). The Angular reactive and template-driven forms specs are tagged `@angular`.
- `DfFormField` supplies the generated control id, label association, size, required state and error/hint descriptions. The toggle uses `aria-labelledby`, matching Angular's label association.
- The content is always added to `aria-describedby`, before caller-provided and field error/hint ids; it is never the accessible name.
