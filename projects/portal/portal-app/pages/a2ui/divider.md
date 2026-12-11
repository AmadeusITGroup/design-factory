---
category: containers
title: Divider
description: A2UI Divider component mapped to Design Factory separator
layout: v2
since: DF v23.0
id: separator
support: Override
accessibility: false
specification: /components/separator
---

Renders as `df-separator` from `@design-factory/angular/separator`.

# Example

<df-demo-a2ui-divider />

# Prop mapping

| A2UI prop                    | Type                       | DF binding                           | Notes                                   |
| ---------------------------- | -------------------------- | ------------------------------------ | --------------------------------------- |
| `axis`                       | `horizontal` \| `vertical` | `[orientation]`                      | Defaults to `horizontal`.               |
| `@accessibility.label`       | dynamic string             | `aria-label` on `df-separator`       | On `df-separator` (`role="separator"`). |
| `@accessibility.description` | dynamic string             | `aria-description` on `df-separator` | On `df-separator` (`role="separator"`). |
| `weight`                     | number                     | `[style.flex]` on `df-separator`     | Layout flex weight.                     |

# Styling

`--a2ui-divider-spacing` is mapped: `DfDividerComponent` applies it on the
`df-separator` element as a **cross-axis** margin (`margin-block` when horizontal, `margin-inline` when
vertical, with a `--df-spacing-3` fallback) so the separator keeps its full length, so a theme can tune divider spacing through the
token bridge. This follows the Design Factory recommendation to apply spacing on the separator element
itself (e.g. `<df-separator class="my-4" />`). The upstream `--a2ui-divider-border` variable is
intentionally not mapped — `df-separator` applies its own Design Factory border styles directly.
