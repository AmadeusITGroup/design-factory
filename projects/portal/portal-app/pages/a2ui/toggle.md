---
title: Toggle
description: DF proprietary A2UI Toggle extension rendered with Design Factory Toggle
---

<df-md-badge type="tip" size="lg">Extension</df-md-badge>

`Toggle` extends the A2UI basic catalog with a Design Factory only on/off switch. It has no A2UI basic catalog counterpart and is not portable to generic A2UI renderers.

## Example

<df-demo-a2ui-toggle />

```json
{
  "version": "1.0",
  "createSurface": {
    "surfaceId": "demo-toggle",
    "catalogId": "https://design-factory.amadeus.net/a2ui/catalogs/df/1.0/catalog.json"
  },
  "updateDataModel": { "surfaceId": "demo-toggle", "path": "/notifications", "value": true },
  "updateComponents": {
    "surfaceId": "demo-toggle",
    "components": [
      { "id": "root", "component": "Column", "children": ["toggle"] },
      {
        "id": "toggle",
        "component": "Toggle",
        "value": { "@path": "/notifications" },
        "label": "Email notifications",
        "action": { "event": { "name": "notificationsToggled" } },
        "@accessibility": { "label": "Toggle email notifications" }
      }
    ]
  }
}
```

The `value` prop is bound to a data path, so the switch is two-way: user changes are written back to the data model and any `action` is dispatched with the new `checked` state in its event context.

## Prop mapping

| A2UI prop              | Type                              | DF binding                        | Notes                                                            |
| ---------------------- | --------------------------------- | --------------------------------- | ---------------------------------------------------------------- |
| `value`                | dynamic boolean                   | `[(checked)]`                     | The on/off state. Two-way via `onUpdate`. Defaults to `false`.   |
| `label`                | dynamic string                    | `<df-toggle>` projected content   | Optional state text next to the switch.                          |
| `disabled`             | dynamic boolean                   | `[disabled]`                      | Defaults to `false`.                                             |
| `action`               | `{ event }` \| `{ functionCall }` | `(checkedChange)` handler         | Optional. Dispatched on change; event context carries `checked`. |
| `@accessibility.label` | dynamic string                    | `aria-label`                      | Optional. Falls back to `label`.                                 |
| `weight`               | number                            | `[style.flex]` on the df- element | Layout flex weight, bound on the df- element.                    |

## Known gaps

| Gap                                           | Reason                                     |
| --------------------------------------------- | ------------------------------------------ |
| Generic A2UI renderers cannot render `Toggle` | This is a Design Factory catalog extension |
