---
title: Badge
description: DF proprietary A2UI Badge extension rendered with Design Factory Badge
---

<df-md-badge type="tip" size="lg">Extension</df-md-badge>

`Badge` extends the A2UI basic catalog with a Design Factory only read-only status indicator. It has no A2UI basic catalog counterpart and is not portable to generic A2UI renderers.

## Example

<df-demo-a2ui-badge />

```json
{
  "version": "1.0",
  "createSurface": {
    "surfaceId": "demo-badge",
    "catalogId": "https://design-factory.amadeus.net/a2ui/catalogs/df/1.0/catalog.json"
  },
  "updateComponents": {
    "surfaceId": "demo-badge",
    "components": [
      { "id": "root", "component": "Row", "children": ["confirmed", "pending", "delayed"] },
      { "id": "confirmed", "component": "Badge", "text": "Confirmed", "type": "success" },
      { "id": "pending", "component": "Badge", "text": "Pending", "type": "warning" },
      { "id": "delayed", "component": "Badge", "text": "Delayed", "type": "danger", "size": "lg" }
    ]
  }
}
```

## Prop mapping

| A2UI prop    | Type                                                                                                          | DF binding                        | Notes                                            |
| ------------ | ------------------------------------------------------------------------------------------------------------- | --------------------------------- | ------------------------------------------------ |
| `text`       | dynamic string                                                                                                | `<df-badge>` content              | Required. The badge label.                       |
| `type`       | `success` \| `info` \| `warning` \| `danger` \| `neutral` \| `tip` \| `chromatic1` \| `chromatic2` \| `white` | `[type]`                          | Defaults to `info`. Clamped to a safe fallback.  |
| `appearance` | `solid` \| `dot`                                                                                              | `[appearance]`                    | Defaults to `solid`. Clamped to a safe fallback. |
| `size`       | `sm` \| `md` \| `lg`                                                                                          | `[size]`                          | Defaults to `md`. Clamped to a safe fallback.    |
| `weight`     | number                                                                                                        | `[style.flex]` on the df- element | Layout flex weight, bound on the df- element.    |

## Known gaps

| Gap                                          | Reason                                     |
| -------------------------------------------- | ------------------------------------------ |
| Generic A2UI renderers cannot render `Badge` | This is a Design Factory catalog extension |
| Badge is read-only                           | `df-badge` has no interaction              |
