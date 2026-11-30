# Badge extension mapping

`Badge` is a Design Factory proprietary A2UI extension. It is not portable to generic A2UI basic catalog renderers.

| A2UI prop                    | Type                                                                                                          | DF binding                       | Notes                                            |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------- | -------------------------------- | ------------------------------------------------ |
| `text`                       | dynamic string                                                                                                | `<df-badge>` content             | Required. The badge label.                       |
| `type`                       | `success` \| `info` \| `warning` \| `danger` \| `neutral` \| `tip` \| `chromatic1` \| `chromatic2` \| `white` | `[type]`                         | Defaults to `info`. Clamped to a safe fallback.  |
| `appearance`                 | `solid` \| `dot`                                                                                              | `[appearance]`                   | Defaults to `solid`. Clamped to a safe fallback. |
| `size`                       | `sm` \| `md` \| `lg`                                                                                          | `[size]`                         | Defaults to `md`. Clamped to a safe fallback.    |
| `@accessibility.label`       | dynamic string                                                                                                | `aria-label` on `df-badge`       | On `df-badge`; adds `role="group"` when set.     |
| `@accessibility.description` | dynamic string                                                                                                | `aria-description` on `df-badge` | On `df-badge`; adds `role="group"` when set.     |
| `weight`                     | number                                                                                                        | `[style.flex]` on `df-badge`     | Layout flex weight.                              |

Enum props are plain strings in the schema and are clamped in the renderer to the supported Design
Factory values with a safe fallback, so an unknown value from an agent never breaks the component.

## Known gaps

| Gap                | Reason                                                               |
| ------------------ | -------------------------------------------------------------------- |
| Badge is read-only | `df-badge` is a presentational status indicator with no interaction. |
