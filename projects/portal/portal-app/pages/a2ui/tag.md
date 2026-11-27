---
title: Tag
description: DF proprietary A2UI Tag extension rendered with Design Factory Tag
---

<df-md-badge type="tip" size="lg">Extension</df-md-badge>

`Tag` extends the A2UI basic catalog with a Design Factory only metadata label. It has no A2UI basic catalog counterpart and is not portable to generic A2UI renderers.

## Example

<df-demo-a2ui-tag />

```json
{
  "version": "1.0",
  "createSurface": {
    "surfaceId": "demo-tag",
    "catalogId": "https://design-factory.amadeus.net/a2ui/catalogs/df/1.0/catalog.json"
  },
  "updateComponents": {
    "surfaceId": "demo-tag",
    "components": [
      { "id": "root", "component": "Row", "children": ["business", "window", "extra_legroom"] },
      { "id": "business", "component": "Tag", "text": "Business", "type": "info" },
      { "id": "window", "component": "Tag", "text": "Window seat", "type": "neutral", "appearance": "outline" },
      { "id": "extra_legroom", "component": "Tag", "text": "Extra legroom", "type": "success", "size": "lg" }
    ]
  }
}
```

## Prop mapping

| A2UI prop    | Type                                                                                                          | DF binding                        | Notes                                           |
| ------------ | ------------------------------------------------------------------------------------------------------------- | --------------------------------- | ----------------------------------------------- |
| `text`       | dynamic string                                                                                                | `<df-tag>` content                | Required. The label and the accessible name.    |
| `type`       | `success` \| `info` \| `warning` \| `danger` \| `neutral` \| `tip` \| `chromatic1` \| `chromatic2` \| `white` | `[type]`                          | Defaults to `info`. Clamped to a safe fallback. |
| `appearance` | `soft` \| `outline`                                                                                           | `[appearance]`                    | Defaults to `soft`. Clamped to a safe fallback. |
| `size`       | `md` \| `lg`                                                                                                  | `[size]`                          | Defaults to `md`. Clamped to a safe fallback.   |
| `disabled`   | dynamic boolean                                                                                               | `[disabled]`                      | Defaults to `false`.                            |
| `weight`     | number                                                                                                        | `[style.flex]` on the df- element | Layout flex weight, bound on the df- element.   |

## Known gaps

| Gap                                        | Reason                                                                                                                                                    |
| ------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Generic A2UI renderers cannot render `Tag` | This is a Design Factory catalog extension                                                                                                                |
| Removable / close interaction deferred     | `df-tag` ships a close control, but a removable tag is interaction. The close/remove behaviour is deferred to the A2UI action model in a future revision. |
