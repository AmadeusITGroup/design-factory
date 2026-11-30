---
category: containers
title: Row
description: A2UI Row layout component with Design Factory spacing tokens
layout: v2
since: DF v23.0
id: row
support: Themed
accessibility: false
---

`Row` lays its children out horizontally with the upstream A2UI renderer. No Design Factory component is involved: the shared token bridge themes it with Design Factory spacing.

# Example

<df-demo-a2ui-row />

# Prop mapping

| A2UI prop                    | Type                                                                                          | DF binding                                        | Notes                                                     |
| ---------------------------- | --------------------------------------------------------------------------------------------- | ------------------------------------------------- | --------------------------------------------------------- |
| `children`                   | string[] or `{ componentId, path }`                                                           | Not mapped                                        | Rendered by the upstream renderer.                        |
| `justify`                    | `start` \| `center` \| `end` \| `spaceBetween` \| `spaceAround` \| `spaceEvenly` \| `stretch` | `justify-content`                                 | Applied by the upstream renderer.                         |
| `align`                      | `start` \| `center` \| `end` \| `stretch`                                                     | `align-items`                                     | Applied by the upstream renderer.                         |
| `@accessibility.label`       | dynamic string                                                                                | `aria-label` + `role="group"` on `a2ui-basic-row` | Set by the upstream renderer when a label is given.       |
| `@accessibility.description` | dynamic string                                                                                | `aria-description` on `a2ui-basic-row`            | Set by the upstream renderer when a description is given. |
| `weight`                     | number                                                                                        | `style.flex` on `a2ui-basic-row`                  | Layout flex weight inside a Row or Column.                |

# Styling

`--a2ui-row-gap` falls back to `--a2ui-spacing-m`, which the token bridge maps to `--df-spacing-3`. No component-specific variable is remapped.
