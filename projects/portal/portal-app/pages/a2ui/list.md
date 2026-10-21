---
title: List
description: A2UI List component rendered with upstream list renderer
---

<span class="badge rounded-pill bg-neutral df-badge-sm">upstream-default</span>

Uses the upstream A2UI list renderer. No DF override is implemented for this component type.

## Example

<df-demo-a2ui-list />

```json
[
  {
    "version": "v0.9",
    "createSurface": {
      "surfaceId": "demo-list",
      "catalogId": "https://design-factory.amadeus.net/a2ui/catalogs/df/v1/catalog.json"
    }
  },
  {
    "version": "v0.9",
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
          "text": { "path": "text" }
        }
      ]
    }
  },
  {
    "version": "v0.9",
    "updateDataModel": {
      "surfaceId": "demo-list",
      "path": "/items",
      "value": [{ "text": "Item 1" }, { "text": "Item 2" }, { "text": "Item 3" }]
    }
  }
]
```

## Prop mapping

| A2UI prop       | Type                                      | Notes                                                                                   |
| --------------- | ----------------------------------------- | --------------------------------------------------------------------------------------- |
| `children`      | template binding (`componentId` + `path`) | Repeats the referenced component over the array at the data-model `path` (see example). |
| `direction`     | `"vertical"` or `"horizontal"`            | Lays the items out along the given axis.                                                |
| `accessibility` | object                                    | Not mapped                                                                              |
| `weight`        | number                                    | Layout flex weight                                                                      |

## CSS variable mapping

No component-specific `--a2ui-list-*` tokens are bridged. The component inherits global theme variables via the shared token bridge.
