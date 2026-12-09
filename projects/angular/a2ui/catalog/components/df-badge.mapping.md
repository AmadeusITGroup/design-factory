# Badge extension mapping

`Badge` is a Design Factory proprietary A2UI extension. It is not portable to generic A2UI basic catalog renderers.

| A2UI prop                    | Type                                                                                                          | DF binding                       | Notes                                                                |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------- | -------------------------------- | -------------------------------------------------------------------- |
| `text`                       | dynamic string                                                                                                | `<df-badge>` content             | Required. The badge label.                                           |
| `type`                       | `success` \| `info` \| `warning` \| `danger` \| `neutral` \| `tip` \| `chromatic1` \| `chromatic2` \| `white` | `[type]`                         | Defaults to `info`. Other values are rejected by schema validation.  |
| `appearance`                 | `solid` \| `dot`                                                                                              | `[appearance]`                   | Defaults to `solid`. Other values are rejected by schema validation. |
| `size`                       | `sm` \| `md` \| `lg`                                                                                          | `[size]`                         | Defaults to `md`. Other values are rejected by schema validation.    |
| `@accessibility.label`       | string or dynamic value                                                                                       | `aria-label` on `df-badge`       | On `df-badge`; adds `role="group"` when set.                         |
| `@accessibility.description` | string or dynamic value                                                                                       | `aria-description` on `df-badge` | On `df-badge`; adds `role="group"` when set.                         |
| `weight`                     | number                                                                                                        | `[style.flex]` on `df-badge`     | Layout flex weight.                                                  |

`type`, `appearance` and `size` are enums in the schema (`z.enum`) and take only the values listed above.
An unknown value fails schema validation, so it never reaches the renderer. These props cannot be
data-bound, and the renderer's own clamp to the default is only a defensive guard.

## Component variables

`Badge` is a Design Factory extension, not an upstream A2UI component, so no `--a2ui-badge-*` variable exists and the token bridge maps none. The look comes from `df-badge` and its Design Factory tokens, so style it as described on the Badge component page. `weight` is applied as an inline `flex` on `df-badge`.

## Known gaps

| Gap                | Reason                                                               |
| ------------------ | -------------------------------------------------------------------- |
| Badge is read-only | `df-badge` is a presentational status indicator with no interaction. |
