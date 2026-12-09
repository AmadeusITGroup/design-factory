# Rating extension mapping

`Rating` is a Design Factory proprietary A2UI extension. It is not portable to generic A2UI basic catalog renderers.

| A2UI prop                    | Type                              | DF binding                        | Notes                                                                                                                                                                                 |
| ---------------------------- | --------------------------------- | --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `value`                      | dynamic number                    | `[(value)]`                       | Required. The rating value. Two-way: user changes are written back via `onUpdate`. Pass `0` for an empty rating; omitting it fails schema validation. A value above `max` is clamped. |
| `max`                        | integer                           | `[max]`                           | Number of stars. Defaults to `5`. Must be a positive integer; other values are rejected by schema validation.                                                                         |
| `readonly`                   | dynamic boolean                   | `[readonly]`                      | Defaults to `false`. Display-only value that keeps the configured tab order.                                                                                                          |
| `resettable`                 | dynamic boolean                   | `[resettable]`                    | Defaults to `false`. When `true`, clicking the current value clears it.                                                                                                               |
| `showValue`                  | dynamic boolean                   | `[showValue]`                     | Defaults to `false`. Shows the committed value before the stars.                                                                                                                      |
| `disabled`                   | dynamic boolean                   | `[disabled]`                      | Defaults to `false`.                                                                                                                                                                  |
| `action`                     | `{ event }` \| `{ functionCall }` | `(valueChange)` handler           | Optional. Dispatched on change via DataContext; event context carries `value`.                                                                                                        |
| `@accessibility.label`       | string or dynamic value           | `aria-label` on `df-rating`       | On `df-rating`, which is `role="slider"`; defaults to `Rating`.                                                                                                                       |
| `@accessibility.description` | string or dynamic value           | `aria-description` on `df-rating` | On `df-rating`.                                                                                                                                                                       |
| `weight`                     | number                            | `[style.flex]` on `df-rating`     | Layout flex weight.                                                                                                                                                                   |

## Component variables

`Rating` is a Design Factory extension, not an upstream A2UI component, so no `--a2ui-rating-*` variable exists and the token bridge maps none. The look comes from `df-rating` and its Design Factory tokens, so style it as described on the Rating component page. `weight` is applied as an inline `flex` on `df-rating`.

## Known gaps

| Gap                     | Reason                                                                                                                                                                                                 |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Fractional display only | `df-rating` renders fractional values. Star clicks select integers, but arrow keys step by 1 from the current value and keep its fraction until a bound is reached (`0` or `max`), so 2.5 becomes 3.5. |
