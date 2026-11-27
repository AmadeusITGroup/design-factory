---
title: Rating
description: DF proprietary A2UI Rating extension rendered with Design Factory Rating
---

<df-md-badge type="tip" size="lg">Extension</df-md-badge>

`Rating` extends the A2UI basic catalog with a Design Factory only star rating. It has no A2UI basic catalog counterpart and is not portable to generic A2UI renderers.

## Example

<df-demo-a2ui-rating />

```json
{
  "version": "1.0",
  "createSurface": {
    "surfaceId": "demo-rating",
    "catalogId": "https://design-factory.amadeus.net/a2ui/catalogs/df/1.0/catalog.json"
  },
  "updateDataModel": { "surfaceId": "demo-rating", "path": "/score", "value": 4 },
  "updateComponents": {
    "surfaceId": "demo-rating",
    "components": [
      { "id": "root", "component": "Column", "children": ["rating"] },
      {
        "id": "rating",
        "component": "Rating",
        "value": { "@path": "/score" },
        "max": 5,
        "showValue": true,
        "action": { "event": { "name": "flightRated" } },
        "@accessibility": { "label": "Rate your flight" }
      }
    ]
  }
}
```

The `value` prop is bound to a data path, so the rating is two-way: selecting a star writes the number back to the data model and any `action` is dispatched with the new `value` in its event context.

## Prop mapping

| A2UI prop              | Type                              | DF binding                        | Notes                                                            |
| ---------------------- | --------------------------------- | --------------------------------- | ---------------------------------------------------------------- |
| `value`                | dynamic number                    | `[(value)]`                       | The rating value. Two-way via `onUpdate`. Defaults to `0`.       |
| `max`                  | integer                           | `[max]`                           | Number of stars. Defaults to `5`. Clamped to a positive integer. |
| `readonly`             | dynamic boolean                   | `[readonly]`                      | Defaults to `false`.                                             |
| `resettable`           | dynamic boolean                   | `[resettable]`                    | Defaults to `false`. Clicking the current value clears it.       |
| `showValue`            | dynamic boolean                   | `[showValue]`                     | Defaults to `false`.                                             |
| `disabled`             | dynamic boolean                   | `[disabled]`                      | Defaults to `false`.                                             |
| `action`               | `{ event }` \| `{ functionCall }` | `(valueChange)` handler           | Optional. Dispatched on change; event context carries `value`.   |
| `@accessibility.label` | dynamic string                    | `aria-label`                      | Optional.                                                        |
| `weight`               | number                            | `[style.flex]` on the df- element | Layout flex weight, bound on the df- element.                    |

## Known gaps

| Gap                                           | Reason                                                     |
| --------------------------------------------- | ---------------------------------------------------------- |
| Generic A2UI renderers cannot render `Rating` | This is a Design Factory catalog extension                 |
| Write-back is integer                         | `df-rating` renders fractions but writes integers on input |
