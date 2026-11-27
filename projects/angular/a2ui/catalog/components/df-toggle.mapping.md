# Toggle extension mapping

`Toggle` is a Design Factory proprietary A2UI extension. It is not portable to generic A2UI basic catalog renderers.

| A2UI prop              | Type                              | DF binding                        | Notes                                                                                      |
| ---------------------- | --------------------------------- | --------------------------------- | ------------------------------------------------------------------------------------------ |
| `value`                | dynamic boolean                   | `[(checked)]`                     | The on/off state. Two-way: user changes are written back via `onUpdate`. Defaults `false`. |
| `label`                | dynamic string                    | `<df-toggle>` projected content   | Optional on/off state text rendered next to the switch.                                    |
| `disabled`             | dynamic boolean                   | `[disabled]`                      | Defaults to `false`.                                                                       |
| `action`               | `{ event }` \| `{ functionCall }` | `(checkedChange)` handler         | Optional. Dispatched on change via DataContext; event context carries `checked`.           |
| `@accessibility.label` | dynamic string                    | `aria-label`                      | Optional. Falls back to `label` when not set.                                              |
| `weight`               | number                            | `[style.flex]` on the df- element | Layout flex weight, bound on the df- element.                                              |

## Known gaps

| Gap | Reason |
| --- | ------ |
