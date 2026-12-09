---
category: containers
title: List
description: A2UI List component rendered by the upstream list renderer
layout: v2
since: DF v23.0
id: list
support: Themed
accessibility: false
---

`List` repeats a template component over an array of the data model, vertically or horizontally. It is rendered by the upstream A2UI renderer and themed through the shared token bridge.

# Example

<df-demo-a2ui-list />

# Prop mapping

| A2UI prop                    | Type                                             | DF binding                                   | Notes                                          |
| ---------------------------- | ------------------------------------------------ | -------------------------------------------- | ---------------------------------------------- |
| `children`                   | template (`{ componentId, path }`) or `string[]` | Not mapped                                   | Repeats the template over the array at `path`. |
| `direction`                  | `vertical` \| `horizontal`                       | Not mapped                                   | Lays the items out along the given axis.       |
| `align`                      | `start` \| `center` \| `end` \| `stretch`        | `align-items`                                | Applied by the upstream renderer.              |
| `@accessibility.label`       | string or dynamic value                          | `aria-label` on the inner list element       | Set by the upstream renderer.                  |
| `@accessibility.description` | string or dynamic value                          | `aria-description` on the inner list element | Set by the upstream renderer.                  |
| `weight`                     | number                                           | `style.flex` on `a2ui-list`                  | Layout flex weight inside a Row or Column.     |

# Styling

`--a2ui-list-gap` falls back to `--a2ui-spacing-s` (`--df-spacing-2`) for a vertical list and to `--a2ui-spacing-m` (`--df-spacing-3`) for a horizontal one. `--a2ui-list-padding` is the inline-start padding of the list, the left indent: it falls back to `--a2ui-spacing-l`, which the token bridge maps to `--df-spacing-5`. No component-specific variable is remapped.
