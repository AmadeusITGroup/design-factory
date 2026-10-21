---
title: Column
description: A2UI Column layout component with Design Factory spacing tokens
---

<span class="badge rounded-pill bg-info df-badge-sm">df-themed-upstream</span>

Uses the upstream ColumnComponent with shared Design Factory spacing tokens. No override component needed; CSS variable bridge provides the DF theming.

## Example

<df-demo-a2ui-column />

```json
[
  {
    "version": "v0.9",
    "createSurface": {
      "surfaceId": "demo-column",
      "catalogId": "https://design-factory.amadeus.net/a2ui/catalogs/df/v1/catalog.json"
    }
  },
  {
    "version": "v0.9",
    "updateComponents": {
      "surfaceId": "demo-column",
      "components": [
        {
          "component": "Column",
          "id": "root",
          "align": "center",
          "children": ["header", "content", "footer"]
        },
        {
          "component": "Text",
          "id": "header",
          "text": "Header",
          "variant": "h1"
        },
        {
          "component": "Text",
          "id": "content",
          "text": "Content goes here.",
          "variant": "body"
        },
        {
          "component": "Text",
          "id": "footer",
          "text": "Footer",
          "variant": "caption"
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

| A2UI variable       | Notes                                                         |
| ------------------- | ------------------------------------------------------------- |
| `--a2ui-column-gap` | Falls back to `--a2ui-spacing-m`, bridged to `--df-spacing-3` |

No component-specific SCSS partial is needed. The single variable chains through the shared spacing bridge.
