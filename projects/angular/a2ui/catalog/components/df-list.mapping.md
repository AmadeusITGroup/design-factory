# A2UI List to Design Factory mapping

Status: themed upstream renderer (no DF override).

Renderer: the upstream A2UI `List` component, rendered as-is. No Design Factory component is involved.

| A2UI prop                    | Type                                  | DF binding                                   | Notes                                          |
| ---------------------------- | ------------------------------------- | -------------------------------------------- | ---------------------------------------------- |
| `children`                   | `string[]` or `{ componentId, path }` | Not mapped                                   | Repeats the template over the array at `path`. |
| `direction`                  | `vertical` or `horizontal`            | Not mapped                                   | Lays the items out along the given axis.       |
| `align`                      | `start`, `center`, `end` or `stretch` | `align-items`                                | Applied by the upstream renderer.              |
| `@accessibility.label`       | string or dynamic value               | `aria-label` on the inner list element       | Set by the upstream renderer.                  |
| `@accessibility.description` | string or dynamic value               | `aria-description` on the inner list element | Set by the upstream renderer.                  |
| `weight`                     | number                                | `style.flex` on `a2ui-list`                  | Layout flex weight inside a Row or Column.     |

## Component variables

`--a2ui-list-gap` falls back to `--a2ui-spacing-s` (`--df-spacing-2`) for a vertical list and to
`--a2ui-spacing-m` (`--df-spacing-3`) for a horizontal one. `--a2ui-list-padding` is the inline-start
padding of the list (its left indent): it falls back to `--a2ui-spacing-l`, which the token bridge maps to
`--df-spacing-5`. No component-specific partial is needed.
