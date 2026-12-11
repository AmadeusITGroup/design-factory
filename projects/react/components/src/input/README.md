# Input

## API

```tsx
import {
  DfAddonText,
  DfInput,
  DfInputClear,
  DfInputGroup,
  DfNumberInput,
  DfTextArea
} from '@design-factory/react/input';

<DfInput type="email" value={email} onChange={(e) => setEmail(e.target.value)} />;

<DfInput type="text" defaultValue="Paris" size="sm" readOnly />;

<DfNumberInput value={amount} onValueChange={(value) => setAmount(value)} />;

<DfTextArea defaultValue="Description" rows={4} />;

<DfInputGroup startAddon={<DfAddonText>https://example.com/users/</DfAddonText>}>
  <DfInput placeholder="Type an input" />
</DfInputGroup>;

<DfInputGroup>
  <DfIcon className="fal fa-search" />
  <DfInput type="search" value={query} onChange={(e) => setQuery(e.target.value)} />
  <DfInputClear />
</DfInputGroup>;

<DfFormField required invalid={touched && !valid}>
  <DfLabel>Email</DfLabel>
  <DfInput type="email" {...register('email')} />
  {touched && !valid && <DfError>Enter a valid email.</DfError>}
</DfFormField>;
```

| Export          | Description                                                                                  |
| --------------- | -------------------------------------------------------------------------------------------- |
| `DfInput`       | Native `<input class="df-input">`.                                                           |
| `DfNumberInput` | Native `<input class="df-input">` that edits a `number \| null` value.                       |
| `DfTextArea`    | Native `<textarea class="df-textarea">`. Not supported in `DfInputGroup`.                    |
| `DfInputGroup`  | `.df-input-group` with start addons, a `.df-input-container` with the input, and end addons. |
| `DfAddonText`   | `.df-addon-text` text addon, for example a prefix, a suffix or a unit.                       |
| `DfInputClear`  | Clear button inside a `DfInputGroup`. Rendered when the input has a value.                   |

Props shared by `DfInput`, `DfNumberInput` and `DfTextArea`:

| Property   | Type                   | Default | Description                                                                         |
| ---------- | ---------------------- | ------- | ----------------------------------------------------------------------------------- |
| `size`     | `'sm' \| 'md' \| 'lg'` | `'md'`  | Size of the control. Uses the `DfInputGroup` size, then the `DfFormField` size.     |
| `invalid`  | `boolean`              | `false` | Invalid style and `aria-invalid="true"`. Uses the `DfFormField` state when not set. |
| `required` | `boolean`              | `false` | `aria-required="true"`. Uses the `DfFormField` state when not set.                  |

All other native attributes and `ref` are forwarded to the native element: `id`, `name`, `value`, `defaultValue`,
`onChange`, `onBlur`, `disabled`, `readOnly`, `placeholder`, `autoComplete`, `aria-describedby`... Use `ref` to focus
the control. Use `onBlur` to mark the control as touched.

`DfInput` properties:

| Property | Type          | Default  | Description                                                                                                       |
| -------- | ------------- | -------- | ----------------------------------------------------------------------------------------------------------------- |
| `type`   | `DfInputType` | `'text'` | `date`, `datetime-local`, `email`, `month`, `number`, `password`, `search`, `tel`, `text`, `time`, `url`, `week`. |

`DfNumberInput` properties:

| Property                 | Type                              | Default     | Description                                                                                   |
| ------------------------ | --------------------------------- | ----------- | --------------------------------------------------------------------------------------------- |
| `value` / `defaultValue` | `number \| null`                  | `null`      | Controlled or initial value. `null` is an empty input.                                        |
| `onValueChange`          | `(value: number \| null) => void` |             | Called on each user edit. `value` is `null` when the input is empty or cannot be parsed.      |
| `onParseErrorChange`     | `(parseError: boolean) => void`   |             | Called when the text becomes or stops being an invalid number. Called before `onValueChange`. |
| `type`                   | `'number' \| 'text'`              | `'text'`    | Type of the native input.                                                                     |
| `inputMode`              | `'numeric' \| 'decimal'`          | `'decimal'` | Virtual keyboard on mobile devices.                                                           |

The typed text is kept while it cannot be parsed, so the user can fix it.

`DfInputGroup` properties:

| Property     | Type                   | Default | Description                                                                            |
| ------------ | ---------------------- | ------- | -------------------------------------------------------------------------------------- |
| `size`       | `'sm' \| 'md' \| 'lg'` | `'md'`  | Size of the group, its addons and its input. Uses the `DfFormField` size when not set. |
| `startAddon` | `ReactNode`            |         | Addons before the input. Each element receives the `df-addon` class.                   |
| `endAddon`   | `ReactNode`            |         | Addons after the input. Each element receives the `df-addon` class.                    |
| `children`   | `ReactNode`            |         | One `DfInput` or `DfNumberInput`, optional icons and one `DfInputClear`.               |

Clicking the `.df-input-container` focuses the input.

`DfInputClear` properties:

| Property     | Type     | Default         | Description                          |
| ------------ | -------- | --------------- | ------------------------------------ |
| `aria-label` | `string` | `'Clear input'` | Accessible name of the clear button. |

The button is disabled when the input is disabled or read-only. A click sets the input value to an empty string,
dispatches a native `input` event, so `onChange` and `onValueChange` are called, then focuses the input.

`DfAddonText` forwards native `div` attributes and `ref`. `DfInputGroup` forwards native `div` attributes and `ref` to
the `.df-input-group` element.

Import the stylesheet explicitly when your bundler does not process component CSS imports:

```ts
import '@design-factory/react/input/styles.css';
```

## ADR

- Implement Input as standalone React components; do not use `@design-factory/core`.
- Render native `<input>` and `<textarea>` elements and forward native props and `ref`. This keeps browser autofill,
  IME, form submission and form library support (`register`, `{...field}`, `name`-based actions).
- Use native `value`, `defaultValue` and `onChange` for text values. Do not add `onValueChange` to `DfInput`.
- Use `size` for the DF size and drop the native numeric `size` attribute, like most React libraries.
- Use `aria-required`, not the native `required` attribute, like Angular. Native browser validation stays off.
- Map Angular `touch` to native `onBlur` and Angular `focus()` to `ref.current.focus()`.
- Connect controls to `DfFormField` with `useDfFormFieldControl({ labelAssociation: 'for' })`.
- Use `startAddon` and `endAddon` props on `DfInputGroup`, because React cannot place children by marker directives.
