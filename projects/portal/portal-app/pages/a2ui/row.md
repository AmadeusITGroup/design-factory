---
title: Row
description: A2UI Row layout component with Design Factory spacing tokens
---

<span class="badge rounded-pill bg-info df-badge-sm">df-themed-upstream</span>

Uses the upstream RowComponent with shared Design Factory spacing tokens. No override component needed; CSS variable bridge provides the DF theming.

## Example

<df-demo-a2ui-row />

```json
[
  {
    "version": "v0.9",
    "createSurface": {
      "surfaceId": "demo-row",
      "catalogId": "https://design-factory.amadeus.net/a2ui/catalogs/df/v1/catalog.json"
    }
  },
  {
    "version": "v0.9",
    "updateComponents": {
      "surfaceId": "demo-row",
      "components": [
        {
          "component": "Row",
          "id": "root",
          "align": "center",
          "justify": "spaceBetween",
          "children": ["left", "center", "right"]
        },
        {
          "component": "Text",
          "id": "left",
          "text": "Left",
          "variant": "body"
        },
        {
          "component": "Text",
          "id": "center",
          "text": "Center",
          "variant": "body"
        },
        {
          "component": "Text",
          "id": "right",
          "text": "Right",
          "variant": "body"
        }
      ]
    }
  }
]
```

## Prop mapping

| A2UI prop                   | Type                                                                                            | Notes                              |
| --------------------------- | ----------------------------------------------------------------------------------------------- | ---------------------------------- |
| `children`                  | `string[]` or `{ componentId, path }`                                                           | Rendered by upstream host directly |
| `justify`                   | `"start" \| "center" \| "end" \| "spaceBetween" \| "spaceAround" \| "spaceEvenly" \| "stretch"` | Mapped to CSS `justify-content`    |
| `align`                     | `"start" \| "center" \| "end" \| "stretch"`                                                     | Mapped to CSS `align-items`        |
| `accessibility.label`       | string or dynamic                                                                               | Not mapped                         |
| `accessibility.description` | string or dynamic                                                                               | Not mapped                         |
| `weight`                    | number                                                                                          | Layout flex weight                 |

## CSS variable mapping

| A2UI variable    | Notes                                                         |
| ---------------- | ------------------------------------------------------------- |
| `--a2ui-row-gap` | Falls back to `--a2ui-spacing-m`, bridged to `--df-spacing-3` |

No component-specific SCSS partial is needed. The single variable chains through the shared spacing bridge.
