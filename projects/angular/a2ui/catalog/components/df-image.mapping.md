# A2UI Image (1.0) token map

Partial: `@design-factory/a2ui/components/image`
A2UI Api name: `Image` (ImageApi.name)
Catalog key: `image`
Outcome: token map (no override component; the upstream ImageComponent renders unchanged)

## Prop mapping

| A2UI prop                    | Type                                                                                    | Notes                                                                                                 |
| ---------------------------- | --------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| `url`                        | string or DynamicValue (required)                                                       | Rendered as `<img src>` by the upstream component                                                     |
| `description`                | string or DynamicValue                                                                  | Rendered as `<img alt>` when `@accessibility.label` is not set                                        |
| `fit`                        | `"contain" \| "cover" \| "fill" \| "none" \| "scaleDown"`                               | Applied to CSS `object-fit`. The renderer applies `cover` when omitted (the schema default is `fill`) |
| `variant`                    | `"icon" \| "avatar" \| "smallFeature" \| "mediumFeature" \| "largeFeature" \| "header"` | Applied as an image class by the upstream component                                                   |
| `@accessibility.label`       | string or dynamic value                                                                 | Used as `<img alt>`, ahead of `description`                                                           |
| `@accessibility.description` | string or dynamic value                                                                 | Rendered as `aria-description` on `<img>`                                                             |
| `weight`                     | number                                                                                  | Layout flex weight; handled at surface level                                                          |

## Component variables

| Variable                          | Value under `.df-a2ui-theme`   | Upstream default | Notes                                                                           |
| --------------------------------- | ------------------------------ | ---------------- | ------------------------------------------------------------------------------- |
| `--a2ui-image-border-radius`      | `--df-borderRadius-main-large` | `0`              | Corners of every image variant, except `avatar`, which is always round (`50%`). |
| `--a2ui-image-icon-size`          | `--df-typo-sizing-2xlarge`     | `24px`           | Width and height of the `icon` variant.                                         |
| `--a2ui-image-avatar-size`        | `--df-spacing-10`              | `40px`           | Width and height of the `avatar` variant.                                       |
| `--a2ui-image-small-feature-size` | `100px`                        | `100px`          | Max width of the `smallFeature` variant. No matching DF token exists.           |
| `--a2ui-image-large-feature-size` | `400px`                        | `400px`          | Max height of the `largeFeature` variant. No matching DF token exists.          |
| `--a2ui-image-header-size`        | `200px`                        | `200px`          | Height of the `header` variant. No matching DF token exists.                    |

## Validation

Token maps have no unit test. Validate with `npm run test:a2ui` and a manual visual check of the default, icon, avatar, smallFeature, largeFeature, and header variants inside a `.df-a2ui-theme` container.
