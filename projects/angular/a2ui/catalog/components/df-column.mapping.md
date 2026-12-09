# A2UI Column to Design Factory mapping

Status: themed upstream renderer (no DF override).

Renderer: the upstream A2UI `Column` component, rendered as-is. No Design Factory component is involved.

| A2UI prop                    | Type                                                                                | DF binding                                           | Notes                                                     |
| ---------------------------- | ----------------------------------------------------------------------------------- | ---------------------------------------------------- | --------------------------------------------------------- |
| `children`                   | `string[]` or `{ componentId, path }`                                               | Not mapped                                           | Rendered by the upstream renderer.                        |
| `justify`                    | `start`, `center`, `end`, `spaceBetween`, `spaceAround`, `spaceEvenly` or `stretch` | `justify-content`                                    | Applied by the upstream renderer.                         |
| `align`                      | `start`, `center`, `end` or `stretch`                                               | `align-items`                                        | Applied by the upstream renderer.                         |
| `@accessibility.label`       | string or dynamic value                                                             | `aria-label` + `role="group"` on `a2ui-basic-column` | Set by the upstream renderer when a label is given.       |
| `@accessibility.description` | string or dynamic value                                                             | `aria-description` on `a2ui-basic-column`            | Set by the upstream renderer when a description is given. |
| `weight`                     | number                                                                              | `style.flex` on `a2ui-basic-column`                  | Layout flex weight inside a Row or Column.                |

## Component variables

`--a2ui-column-gap` falls back to `--a2ui-spacing-m`, which the token bridge already maps to
`--df-spacing-3`. `--a2ui-column-width` sets the width of the column and defaults to `100%`. No
component-specific partial is needed.
