# Toggle extension mapping

`Toggle` is a Design Factory proprietary A2UI extension. It is not portable to generic A2UI basic catalog renderers.

| A2UI prop                    | Type                              | DF binding                       | Notes                                                                                                              |
| ---------------------------- | --------------------------------- | -------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `value`                      | dynamic boolean                   | `[(checked)]`                    | The on/off state. Two-way: user changes are written back via `onUpdate`. Defaults `false`.                         |
| `label`                      | dynamic string                    | `<df-toggle>` projected content  | Optional on/off state text rendered next to the switch.                                                            |
| `disabled`                   | dynamic boolean                   | `[disabled]`                     | Defaults to `false`.                                                                                               |
| `action`                     | `{ event }` \| `{ functionCall }` | `(checkedChange)` handler        | Optional. Dispatched on change via DataContext; event context carries `checked`.                                   |
| `@accessibility.label`       | string or dynamic value           | `[aria-label]` on `df-toggle`    | `df-toggle` forwards it to its switch input; defaults to `label`.                                                  |
| `@accessibility.description` | string or dynamic value           | `aria-describedby` on the switch | Rendered as hidden text linked through `df-toggle`'s `[aria-describedby]`, so it reaches the `input[role=switch]`. |
| `weight`                     | number                            | `[style.flex]` on `df-toggle`    | Layout flex weight.                                                                                                |

## Component variables

`Toggle` is a Design Factory extension, not an upstream A2UI component, so no `--a2ui-toggle-*` variable exists and the token bridge maps none. The look comes from `df-toggle` and its Design Factory tokens, so style it as described on the Toggle component page. `weight` is applied as an inline `flex` on `df-toggle`.
