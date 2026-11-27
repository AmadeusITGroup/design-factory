---
title: List
description: A2UI List component rendered with upstream list renderer
---

<df-md-badge type="neutral" size="lg">upstream-default</df-md-badge>

Uses the upstream A2UI list renderer. No DF override is implemented for this component type.

## Example

<df-demo-a2ui-list />

```json
[
  {
    "version": "1.0",
    "createSurface": {
      "surfaceId": "demo-list",
      "catalogId": "https://design-factory.amadeus.net/a2ui/catalogs/df/1.0/catalog.json"
    }
  },
  {
    "version": "1.0",
    "updateComponents": {
      "surfaceId": "demo-list",
      "components": [
        {
          "component": "Column",
          "id": "root",
          "children": ["list1"]
        },
        {
          "id": "list1",
          "component": "List",
          "direction": "vertical",
          "children": {
            "componentId": "listItem",
            "path": "/items"
          }
        },
        {
          "id": "listItem",
          "component": "Text",
          "text": { "@path": "text" }
        }
      ]
    }
  },
  {
    "version": "1.0",
    "updateDataModel": {
      "surfaceId": "demo-list",
      "path": "/items",
      "value": [{ "text": "Item 1" }, { "text": "Item 2" }, { "text": "Item 3" }]
    }
  }
]
```

## Prop mapping

| A2UI prop        | Type                                      | Notes                                                                                   |
| ---------------- | ----------------------------------------- | --------------------------------------------------------------------------------------- |
| `children`       | template binding (`componentId` + `path`) | Repeats the referenced component over the array at the data-model `path` (see example). |
| `direction`      | `"vertical"` or `"horizontal"`            | Lays the items out along the given axis.                                                |
| `@accessibility` | object                                    | Not mapped                                                                              |
| `weight`         | number                                    | Layout flex weight                                                                      |

## CSS variable mapping

No component-specific `--a2ui-list-*` tokens are bridged. The component inherits global theme variables via the shared token bridge.
