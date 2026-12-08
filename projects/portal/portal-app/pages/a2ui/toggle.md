---
category: actions
title: Toggle
description: DF proprietary A2UI Toggle extension rendered with Design Factory Toggle
layout: v2
since: DF v23.0
id: toggle
support: Extension
accessibility: false
specification: /components/toggle
---

`Toggle` extends the A2UI basic catalog with a Design Factory only on/off switch. This component is not portable to generic A2UI renderers. The `value` prop is bound to a data path, so the switch is two-way: user changes are written back to the data model, and any `action` is dispatched with the new `checked` state in its event context.

# Example

<df-demo-a2ui-toggle />

# Prop mapping

| A2UI prop                    | Type                              | DF binding                       | Notes                                                                                                              |
| ---------------------------- | --------------------------------- | -------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `value`                      | dynamic boolean                   | `[(checked)]`                    | The on/off state. Two-way: user changes are written back via `onUpdate`. Defaults `false`.                         |
| `label`                      | dynamic string                    | `<df-toggle>` projected content  | Optional on/off state text rendered next to the switch.                                                            |
| `disabled`                   | dynamic boolean                   | `[disabled]`                     | Defaults to `false`.                                                                                               |
| `action`                     | `{ event }` \| `{ functionCall }` | `(checkedChange)` handler        | Optional. Dispatched on change via DataContext; event context carries `checked`.                                   |
| `@accessibility.label`       | dynamic string                    | `[aria-label]` on `df-toggle`    | `df-toggle` forwards it to its switch input; defaults to `label`.                                                  |
| `@accessibility.description` | dynamic string                    | `aria-describedby` on the switch | Rendered as hidden text linked through `df-toggle`'s `[aria-describedby]`, so it reaches the `input[role=switch]`. |
| `weight`                     | number                            | `[style.flex]` on `df-toggle`    | Layout flex weight.                                                                                                |

# Limitations

| Limitation                                    | Reason                                     |
| --------------------------------------------- | ------------------------------------------ |
| Generic A2UI renderers cannot render `Toggle` | This is a Design Factory catalog extension |
