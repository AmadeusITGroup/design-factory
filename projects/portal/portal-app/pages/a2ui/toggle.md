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

# Anatomy

The renderer follows the [Toggle guidelines](/components/toggle): an optional description `label` above the switch, the switch, and a state label after it that shows `onLabel` or `offLabel` (default "On" and "Off") and changes with the value. Clicking the switch or its state text toggles it; the rest of the row does not.

# Prop mapping

| A2UI prop                    | Type                              | DF binding                          | Notes                                                                                                                                                                              |
| ---------------------------- | --------------------------------- | ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `value`                      | dynamic boolean                   | `[(checked)]`                       | The on/off state. Two-way: user changes are written back via `onUpdate`. Defaults `false`.                                                                                         |
| `label`                      | dynamic string                    | `<df-label [for]>` above the switch | Optional description label naming the setting, such as "Notifications". It names the switch unless `@accessibility.label` is set.                                                  |
| `onLabel`                    | dynamic string                    | `<df-toggle>` projected content     | Optional state label shown after the switch while it is on. Defaults to a localized "On".                                                                                          |
| `offLabel`                   | dynamic string                    | `<df-toggle>` projected content     | Optional state label shown after the switch while it is off. Defaults to a localized "Off".                                                                                        |
| `disabled`                   | dynamic boolean                   | `[disabled]`                        | Defaults to `false`.                                                                                                                                                               |
| `action`                     | `{ event }` \| `{ functionCall }` | `(checkedChange)` handler           | Optional. Dispatched on change via DataContext; event context carries `checked`.                                                                                                   |
| `@accessibility.label`       | string or dynamic value           | `[aria-label]` on `df-toggle`       | `df-toggle` forwards it to its switch input. Without it, the description `label` names the switch through `df-label`, then a localized "Toggle" (with a dev-mode console warning). |
| `@accessibility.description` | string or dynamic value           | `aria-describedby` on the switch    | Rendered as hidden text linked through `df-toggle`'s `[aria-describedby]`, so it reaches the `input[role=switch]`.                                                                 |
| `weight`                     | number                            | `[style.flex]` on a wrapper `div`   | Layout flex weight. It sits on the wrapper, never on `df-toggle`, which forwards clicks on its whole host to the switch.                                                           |

# Styling

`Toggle` is a Design Factory extension, not an upstream A2UI component, so no `--a2ui-toggle-*` variable exists and the token bridge maps none. The look comes from `df-toggle` and its Design Factory tokens, so style it as described on the Toggle component page. `weight` is applied as an inline `flex` on a wrapper around the label and `df-toggle`, so only the switch and its state text are clickable.

# Limitations

| Limitation                                    | Reason                                     |
| --------------------------------------------- | ------------------------------------------ |
| Generic A2UI renderers cannot render `Toggle` | This is a Design Factory catalog extension |
