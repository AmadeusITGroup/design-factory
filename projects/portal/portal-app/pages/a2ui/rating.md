---
category: forms
title: Rating
description: DF proprietary A2UI Rating extension rendered with Design Factory Rating
layout: v2
since: DF v23.0
id: rating
support: Extension
accessibility: false
specification: /components/rating
---

`Rating` extends the A2UI basic catalog with a Design Factory only star rating. This component is not portable to generic A2UI renderers. The `value` prop is bound to a data path, so the rating is two-way: selecting a star writes the number back to the data model, and any `action` is dispatched with the new `value` in its event context.

# Example

<df-demo-a2ui-rating />

# Prop mapping

| A2UI prop                    | Type                              | DF binding                        | Notes                                                                                                                                                                                                                                          |
| ---------------------------- | --------------------------------- | --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `value`                      | dynamic number                    | `[(value)]`                       | Required. The rating value. Two-way: user changes are written back via `onUpdate`. Pass `0` for an empty rating; omitting it fails schema validation. A value above `max` is clamped.                                                          |
| `label`                      | dynamic string                    | `df-label` in `df-form-field`     | Optional. Visible label above the stars. It names the rating (`aria-labelledby`) unless `@accessibility.label` is set, which wins.                                                                                                             |
| `description`                | dynamic string                    | `df-hint` in `df-form-field`      | Optional. Help text below the stars, described by `aria-describedby`. Use it when the scale is not self-evident, for example `1 = Poor, 5 = Excellent`.                                                                                        |
| `max`                        | integer                           | `[max]`                           | Number of stars. Defaults to `5`. Must be a positive integer; other values are rejected by schema validation. The Rating guidelines ask for the full 0-5 scale, so keep `5` unless the scale really differs; `df-rating` does not restrict it. |
| `readonly`                   | dynamic boolean                   | `[readonly]`                      | Defaults to `false`. Display-only value that keeps the configured tab order.                                                                                                                                                                   |
| `resettable`                 | dynamic boolean                   | `[resettable]`                    | Defaults to `false`. When `true`, clicking the current value clears it.                                                                                                                                                                        |
| `showValue`                  | dynamic boolean                   | `[showValue]`                     | Defaults to `false`. Shows the committed value before the stars.                                                                                                                                                                               |
| `disabled`                   | dynamic boolean                   | `[disabled]`                      | Defaults to `false`.                                                                                                                                                                                                                           |
| `action`                     | `{ event }` \| `{ functionCall }` | `(valueChange)` handler           | Optional. Dispatched on change via DataContext; event context carries `value`.                                                                                                                                                                 |
| `@checks`                    | array (optional)                  | `df-error` in `df-form-field`     | Evaluated by A2UI. A failing rule shows its message through `df-error`, turns the stars to the error state (`df-rating-invalid`) and marks the rating `aria-invalid`. The rating stays interactive.                                            |
| `@accessibility.label`       | string or dynamic value           | `aria-label` on `df-rating`       | On `df-rating`, which is `role="slider"`. Wins over the `label` as the accessible name; without either, defaults to `Rating`.                                                                                                                  |
| `@accessibility.description` | string or dynamic value           | `aria-description` on `df-rating` | On `df-rating`.                                                                                                                                                                                                                                |
| `weight`                     | number                            | `[style.flex]` on a wrapper `div` | Layout flex weight.                                                                                                                                                                                                                            |

# Styling

`Rating` is a Design Factory extension, not an upstream A2UI component, so no `--a2ui-rating-*` variable exists and the token bridge maps none. The look comes from `df-rating` and its Design Factory tokens, so style it as described on the Rating component page. `weight` is applied as an inline `flex` on a wrapper `div`, so the inline `df-rating` keeps its own size.

# Limitations

| Limitation                                    | Reason                                                                                                                                                                                                 |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Generic A2UI renderers cannot render `Rating` | This is a Design Factory catalog extension                                                                                                                                                             |
| Fractional display only                       | `df-rating` renders fractional values. Star clicks select integers, but arrow keys step by 1 from the current value and keep its fraction until a bound is reached (`0` or `max`), so 2.5 becomes 3.5. |
