# Toggle extension mapping

`Toggle` is a Design Factory proprietary A2UI extension. It is not portable to generic A2UI basic catalog renderers.

| A2UI prop                    | Type                              | DF binding                          | Notes                                                                                                                                                                              |
| ---------------------------- | --------------------------------- | ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `value`                      | dynamic boolean                   | `[(checked)]`                       | The on/off state. Two-way: user changes are written back via `onUpdate`. Defaults `false`.                                                                                         |
| `label`                      | dynamic string                    | `<df-label [for]>` above the switch | Optional description label naming the setting, such as "Notifications". It names the switch unless `@accessibility.label` is set.                                                  |
| `onLabel`                    | dynamic string                    | `<df-toggle>` projected content     | Optional state label shown after the switch while it is on. Defaults to a localized "On".                                                                                          |
| `offLabel`                   | dynamic string                    | `<df-toggle>` projected content     | Optional state label shown after the switch while it is off. Defaults to a localized "Off".                                                                                        |
| `disabled`                   | dynamic boolean                   | `[disabled]`                        | Defaults to `false`.                                                                                                                                                               |
| `action`                     | `{ event }` \| `{ functionCall }` | `(checkedChange)` handler           | Optional. Dispatched on change via DataContext; event context carries `checked`.                                                                                                   |
| `@accessibility.label`       | string or dynamic value           | `[aria-label]` on `df-toggle`       | `df-toggle` forwards it to its switch input. Without it, the description `label` names the switch through `df-label`, then a localized "Toggle" (with a dev-mode console warning). |
| `@accessibility.description` | string or dynamic value           | `aria-describedby` on the switch    | Rendered as hidden text linked through `df-toggle`'s `[aria-describedby]`, so it reaches the `input[role=switch]`.                                                                 |
| `weight`                     | number                            | `[style.flex]` on a wrapper `div`   | Layout flex weight. It sits on the wrapper, never on `df-toggle`, which forwards clicks on its whole host to the switch.                                                           |

## Component variables

`Toggle` is a Design Factory extension, not an upstream A2UI component, so no `--a2ui-toggle-*` variable exists and the token bridge maps none. The look comes from `df-toggle` and its Design Factory tokens, so style it as described on the Toggle component page. `weight` is applied as an inline `flex` on a wrapper around the label and `df-toggle`, so only the switch and its state text are clickable.
