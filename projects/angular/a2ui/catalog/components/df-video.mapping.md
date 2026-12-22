# A2UI Video (1.0) token map

Partial: `@design-factory/a2ui/components/video`
A2UI Api name: `Video` (VideoApi.name)
Catalog key: `video`
Outcome: token map (no override component; the upstream VideoComponent renders unchanged)

## Prop mapping

| A2UI prop                    | Type                              | Notes                                               |
| ---------------------------- | --------------------------------- | --------------------------------------------------- |
| `url`                        | string or DynamicValue (required) | Rendered as `<video src>` by the upstream component |
| `@accessibility.label`       | string or dynamic value           | Rendered as `aria-label` on `<video>`               |
| `@accessibility.description` | string or dynamic value           | Rendered as `aria-description` on `<video>`         |
| `weight`                     | number                            | Layout flex weight; handled at surface level        |

## Component variables

| Variable                     | Value under `.df-a2ui-theme`   | Upstream default | Notes                        |
| ---------------------------- | ------------------------------ | ---------------- | ---------------------------- |
| `--a2ui-video-border-radius` | `--df-borderRadius-main-large` | `0`              | Corners of the native video. |

## Validation

Token maps have no unit test. Validate with `npm run test:a2ui` and a manual visual check of a video inside a `.df-a2ui-theme` container.
