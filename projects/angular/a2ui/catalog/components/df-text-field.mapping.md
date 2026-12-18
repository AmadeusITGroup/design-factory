# A2UI TextField (1.0) mapping

Override component: `DfTextFieldComponent`
Partial: `@design-factory/a2ui/components/text-field`
A2UI Api name: `TextField` (TextFieldApi.name)
Catalog key: `textField`
Outcome: override using `df-form-field` + `input[dfInput]` from `@design-factory/angular`

`DfTextFieldApi` extends the upstream `TextField` schema with one optional DF prop, `helpText` (see below).

## Prop mapping

| A2UI prop                    | Type                                          | DF binding                                              | Notes                                                                                                                                                             |
| ---------------------------- | --------------------------------------------- | ------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `label`                      | string or dynamic value (required)            | `<df-label>` content                                    | Required by the catalog; use an empty string for no label text. Omitted when empty.                                                                               |
| `value`                      | string or dynamic value (required)            | `[value]` on `input`; `onUpdate` on `(input)` event     | Pass an empty string for an initially empty field.                                                                                                                |
| `placeholder`                | string or dynamic value (optional)            | `[placeholder]` on `input`                              |                                                                                                                                                                   |
| `helpText`                   | string or dynamic value (optional, DF)        | `<df-hint>` in the form field                           | DF extension. Linked to the input through `aria-describedby` by the form field.                                                                                   |
| `variant`                    | `shortText \| longText \| number \| obscured` | `[type]` on `input`                                     | `obscured` → `password`, `number` → `number`, others → `text`; `longText` renders a `textarea`.                                                                   |
| `@checks`                    | array (optional)                              | Evaluated by A2UI into `isValid` and `validationErrors` | The input is marked `aria-invalid`. A `required` check also sets `[required]` on the input, which shows the mandatory indicator of the label and `aria-required`. |
| `isValid`                    | boolean (resolved from checks)                | `[class.df-input-invalid]` on input                     | Gates `df-error` display.                                                                                                                                         |
| `validationErrors`           | string[] (resolved)                           | One `<df-error>` per message                            | Shown when `isValid` is false.                                                                                                                                    |
| `@accessibility.label`       | string or dynamic value                       | `aria-label` on `input`                                 | Applied through `a2uiAccessibilityTarget`.                                                                                                                        |
| `@accessibility.description` | string or dynamic value                       | `aria-description` on `input`                           | Applied through `a2uiAccessibilityTarget`.                                                                                                                        |
| `weight`                     | number                                        | `[style.flex]` on `df-form-field`                       | Layout flex weight.                                                                                                                                               |

Note: the `longText` variant renders `textarea[dfTextArea]` with the same bindings (`[value]`, `[placeholder]`, `(input)`, `a2uiAccessibilityTarget`) and `df-textarea-invalid` instead of `df-input-invalid`, so users can enter line breaks.

Note: `DfInput` uses `NgControl` for its own `touchedInvalid` computed. Since no `NgControl` is provided in the A2UI surface context, the host binding `[class.df-input-invalid]` from `DfInput` will always evaluate to `false`. The override applies `df-input-invalid` directly via a template class binding on the `isValid` check signal instead.

## Password visibility toggle

The `obscured` variant wraps the input in `df-input-group` and adds a `dfIconButton` (`neutral`, `text`, `fa-eye` /
`fa-eye-slash`) that switches the input between `type=password` and `type=text`, following the Input developer docs.
The button is named "Show password" / "Hide password", the input keeps `autocomplete="current-password"`, and other
variants render no toggle.

## Component variables

| A2UI variable                         | DF token / value                                 | Notes                                           |
| ------------------------------------- | ------------------------------------------------ | ----------------------------------------------- |
| `--a2ui-textfield-label-font-size`    | (not set; use bridge)                            | Falls back to `--a2ui-font-size-s` (bridged)    |
| `--a2ui-textfield-label-font-weight`  | `var(--df-typo-weight-regular)`                  | Replaces hardcoded `bold`                       |
| `--a2ui-textfield-padding`            | (not set; df-input uses own padding)             | `df-input` sets `padding` directly              |
| `--a2ui-textfield-border`             | (not set; df-input uses own border)              | `df-input` sets `border` via DF tokens directly |
| `--a2ui-textfield-border-radius`      | (not set; df-input uses own border-radius)       | `df-input` sets `border-radius` via DF tokens   |
| `--a2ui-textfield-color-border-focus` | (not set; df-input handles focus natively)       | `df-input` uses DF focus-box-shadow mixin       |
| `--a2ui-textfield-color-error`        | (not set; df-input-invalid + df-error handle it) | Error state handled via class and `df-error`    |

No variable in this table affects `DfTextFieldComponent`: `df-form-field` and `dfInput` do not read
`--a2ui-textfield-*`. The SCSS partial sets only `--a2ui-textfield-label-font-weight`, which the
upstream `TextField` renderer reads (default `bold`); it matters only when that renderer is used
without the override (e.g. in other integrations that import only the token bridge).

## Validation

Run `npm run test:a2ui` (covers `df-text-field.component.spec.ts` and `df-a2ui-inputs.spec.ts`, and compiles the SCSS).
Manual visual check: render a TextField inside a `.df-a2ui-theme` container and verify label
styling, input border, focus ring, and error display match the DF form-field design.
