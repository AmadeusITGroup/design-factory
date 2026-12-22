---
category: media
title: Image
description: A2UI Image component rendered with upstream implementation and Design Factory tokens
layout: v2
since: DF v23.0
id: a2ui-image
support: Token Map
accessibility: false
---

Uses the upstream A2UI image renderer with image radius and sizing variables mapped to Design Factory tokens where matching tokens exist.

# Example

<df-demo-a2ui-image />

# Prop mapping

| A2UI prop                    | Type                                                                                    | Notes                                                                                                 |
| ---------------------------- | --------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| `url`                        | string or DynamicValue (required)                                                       | Rendered as `<img src>` by the upstream component                                                     |
| `description`                | string or DynamicValue                                                                  | Rendered as `<img alt>` when `@accessibility.label` is not set                                        |
| `fit`                        | `"contain" \| "cover" \| "fill" \| "none" \| "scaleDown"`                               | Applied to CSS `object-fit`. The renderer applies `cover` when omitted (the schema default is `fill`) |
| `variant`                    | `"icon" \| "avatar" \| "smallFeature" \| "mediumFeature" \| "largeFeature" \| "header"` | Applied as an image class by the upstream component                                                   |
| `@accessibility.label`       | string or dynamic value                                                                 | Used as `<img alt>`, ahead of `description`                                                           |
| `@accessibility.description` | string or dynamic value                                                                 | Rendered as `aria-description` on `<img>`                                                             |
| `weight`                     | number                                                                                  | Layout flex weight                                                                                    |

# Styling

| Variable                          | Value under `.df-a2ui-theme`   | Upstream default | Notes                                                                           |
| --------------------------------- | ------------------------------ | ---------------- | ------------------------------------------------------------------------------- |
| `--a2ui-image-border-radius`      | `--df-borderRadius-main-large` | `0`              | Corners of every image variant, except `avatar`, which is always round (`50%`). |
| `--a2ui-image-icon-size`          | `--df-typo-sizing-2xlarge`     | `24px`           | Width and height of the `icon` variant.                                         |
| `--a2ui-image-avatar-size`        | `--df-spacing-10`              | `40px`           | Width and height of the `avatar` variant.                                       |
| `--a2ui-image-small-feature-size` | `100px`                        | `100px`          | Max width of the `smallFeature` variant. No matching DF token exists.           |
| `--a2ui-image-large-feature-size` | `400px`                        | `400px`          | Max height of the `largeFeature` variant. No matching DF token exists.          |
| `--a2ui-image-header-size`        | `200px`                        | `200px`          | Height of the `header` variant. No matching DF token exists.                    |

# Known gaps

- `mediumFeature` has no upstream CSS variable. It renders with default image sizing.
