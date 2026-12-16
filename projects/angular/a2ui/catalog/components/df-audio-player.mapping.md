# A2UI AudioPlayer (1.0) token map

Partial: `@design-factory/a2ui/components/audio-player`
A2UI Api name: `AudioPlayer` (AudioPlayerApi.name)
Catalog key: `audioPlayer`
Outcome: token map (no override component; the upstream AudioPlayerComponent renders unchanged)

## Prop mapping

| A2UI prop                    | Type                              | Notes                                                                                                    |
| ---------------------------- | --------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `url`                        | string or DynamicValue (required) | Rendered as `<audio src>` by the upstream component                                                      |
| `description`                | string or DynamicValue            | Rendered above the native audio control by the upstream component                                        |
| `@accessibility.label`       | string or dynamic value           | Rendered as `aria-label` on `<audio>`; without it, `aria-labelledby` points to the visible `description` |
| `@accessibility.description` | string or dynamic value           | Rendered as `aria-description` on `<audio>`                                                              |
| `weight`                     | number                            | Layout flex weight; handled at surface level                                                             |

## Component variables

| Variable                               | Value under `.df-a2ui-theme`                 | Upstream default                                           | Notes                                  |
| -------------------------------------- | -------------------------------------------- | ---------------------------------------------------------- | -------------------------------------- |
| `--a2ui-audioplayer-background`        | `--df-color-inert-neutral-subtle-background` | `transparent`                                              | Background of the player container.    |
| `--a2ui-audioplayer-border-radius`     | `--df-borderRadius-main-large`               | `0`                                                        | Corners of the player container.       |
| `--a2ui-audioplayer-padding`           | `--df-spacing-3`                             | `0`                                                        | Inner padding of the player container. |
| `--a2ui-audioplayer-description-color` | Not set                                      | `--a2ui-text-caption-color`, then `light-dark(#666, #aaa)` | Color of the visible description.      |

## Shared variables

`--a2ui-spacing-xs`, `--a2ui-font-size-s`, and `--a2ui-text-caption-color` are already handled by the shared bridge and text token map.

## Validation

Token maps have no unit test. Validate with `npm run test:a2ui` and a manual visual check of an audio player inside a `.df-a2ui-theme` container.
