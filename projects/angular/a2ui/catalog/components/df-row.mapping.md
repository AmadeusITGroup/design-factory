# A2UI Row (1.0) token map

Partial: none (no component-specific variables require remapping)
A2UI Api name: `Row` (RowApi.name)
Catalog key: `row`
Outcome: token map (no override component; the upstream RowComponent renders as-is)

## Prop mapping

| A2UI prop                    | Type                                                                                            | Notes                                                                     |
| ---------------------------- | ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| `children`                   | `string[]` or `{ componentId, path }`                                                           | Rendered by the upstream host directly                                    |
| `justify`                    | `"center" \| "end" \| "spaceAround" \| "spaceBetween" \| "spaceEvenly" \| "start" \| "stretch"` | Mapped to CSS `justify-content` by the upstream component via JUSTIFY_MAP |
| `align`                      | `"start" \| "center" \| "end" \| "stretch"`                                                     | Mapped to CSS `align-items` directly                                      |
| `@accessibility.label`       | string or dynamic                                                                               | Not mapped; no CSS surface                                                |
| `@accessibility.description` | string or dynamic                                                                               | Not mapped; no CSS surface                                                |
| `weight`                     | number                                                                                          | Layout flex weight; handled at surface level                              |

## CSS variable mapping

| A2UI variable    | DF token              | Notes                                                                 |
| ---------------- | --------------------- | --------------------------------------------------------------------- |
| `--a2ui-row-gap` | (not set; use bridge) | Falls back to `--a2ui-spacing-m`, already bridged to `--df-spacing-3` |

No `_row.scss` partial is needed. The single variable `--a2ui-row-gap` chains through the
shared spacing bridge automatically.

## Validation

Token maps have no unit test. Validate with `npm run test:a2ui` (no new file to lint)
and a manual visual check of row layout inside a `.df-a2ui-theme` container.
