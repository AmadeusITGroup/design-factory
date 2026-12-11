# A2UI Divider to Design Factory mapping

Status: DF override.

Renderer: `DfDividerComponent`, using `df-separator` from `@design-factory/angular/separator`.

| A2UI prop                    | Type                       | DF binding                           | Notes                                   |
| ---------------------------- | -------------------------- | ------------------------------------ | --------------------------------------- |
| `axis`                       | `horizontal` or `vertical` | `[orientation]`                      | Defaults to `horizontal`.               |
| `@accessibility.label`       | string or dynamic value    | `aria-label` on `df-separator`       | On `df-separator` (`role="separator"`). |
| `@accessibility.description` | string or dynamic value    | `aria-description` on `df-separator` | On `df-separator` (`role="separator"`). |
| `weight`                     | number                     | `[style.flex]` on `df-separator`     | Layout flex weight.                     |

## Component variables

`--a2ui-divider-spacing` is mapped: the renderer applies it on the `df-separator` element as a
**cross-axis** margin (`margin-block` for a horizontal separator, `margin-inline` for a vertical one,
with a `--df-spacing-3` fallback) so the separator keeps its full length, so divider spacing can be tuned through the token bridge. This
matches the Design Factory recommendation to apply spacing on the separator element itself (e.g.
`<df-separator class="my-4" />`).

`--a2ui-divider-border` is not remapped because `df-separator` applies its own Design Factory border
styles directly.
