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

| A2UI prop                    | Type                              | DF binding                        | Notes                                                                                  |
| ---------------------------- | --------------------------------- | --------------------------------- | -------------------------------------------------------------------------------------- |
| `value`                      | dynamic number                    | `[(value)]`                       | The rating value. Two-way: user changes are written back via `onUpdate`. Defaults `0`. |
| `max`                        | integer                           | `[max]`                           | Number of stars. Defaults to `5`. Clamped to a positive integer with a safe fallback.  |
| `readonly`                   | dynamic boolean                   | `[readonly]`                      | Defaults to `false`. Display-only value that keeps the configured tab order.           |
| `resettable`                 | dynamic boolean                   | `[resettable]`                    | Defaults to `false`. When `true`, clicking the current value clears it.                |
| `showValue`                  | dynamic boolean                   | `[showValue]`                     | Defaults to `false`. Shows the committed value before the stars.                       |
| `disabled`                   | dynamic boolean                   | `[disabled]`                      | Defaults to `false`.                                                                   |
| `action`                     | `{ event }` \| `{ functionCall }` | `(valueChange)` handler           | Optional. Dispatched on change via DataContext; event context carries `value`.         |
| `@accessibility.label`       | dynamic string                    | `aria-label` on `df-rating`       | On `df-rating`, which is `role="slider"`; defaults to `Rating`.                        |
| `@accessibility.description` | dynamic string                    | `aria-description` on `df-rating` | On `df-rating`.                                                                        |
| `weight`                     | number                            | `[style.flex]` on `df-rating`     | Layout flex weight.                                                                    |

# Limitations

| Limitation                                    | Reason                                                                              |
| --------------------------------------------- | ----------------------------------------------------------------------------------- |
| Generic A2UI renderers cannot render `Rating` | This is a Design Factory catalog extension                                          |
| Fractional display only                       | `df-rating` renders fractional values but only writes back integers on interaction. |
