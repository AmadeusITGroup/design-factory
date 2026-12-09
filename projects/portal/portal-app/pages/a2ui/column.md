---
category: containers
title: Column
description: A2UI Column layout component with Design Factory spacing tokens
layout: v2
since: DF v23.0
id: column
support: Themed
accessibility: false
---

`Column` lays its children out vertically with the upstream A2UI renderer. No Design Factory component is involved: the shared token bridge themes it with Design Factory spacing.

# Example

<df-demo-a2ui-column />

# Prop mapping

| A2UI prop                    | Type                                                                                          | DF binding                                           | Notes                                                     |
| ---------------------------- | --------------------------------------------------------------------------------------------- | ---------------------------------------------------- | --------------------------------------------------------- |
| `children`                   | string[] or `{ componentId, path }`                                                           | Not mapped                                           | Rendered by the upstream renderer.                        |
| `justify`                    | `start` \| `center` \| `end` \| `spaceBetween` \| `spaceAround` \| `spaceEvenly` \| `stretch` | `justify-content`                                    | Applied by the upstream renderer.                         |
| `align`                      | `start` \| `center` \| `end` \| `stretch`                                                     | `align-items`                                        | Applied by the upstream renderer.                         |
| `@accessibility.label`       | string or dynamic value                                                                       | `aria-label` + `role="group"` on `a2ui-basic-column` | Set by the upstream renderer when a label is given.       |
| `@accessibility.description` | string or dynamic value                                                                       | `aria-description` on `a2ui-basic-column`            | Set by the upstream renderer when a description is given. |
| `weight`                     | number                                                                                        | `style.flex` on `a2ui-basic-column`                  | Layout flex weight inside a Row or Column.                |

# Styling

`--a2ui-column-gap` falls back to `--a2ui-spacing-m`, which the token bridge maps to `--df-spacing-3`. `--a2ui-column-width` sets the width of the column and defaults to `100%`. No component-specific variable is remapped.
