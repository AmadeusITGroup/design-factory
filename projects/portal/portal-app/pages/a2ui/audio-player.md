---
category: media
title: Audio Player
description: A2UI AudioPlayer component rendered with upstream native audio renderer and Design Factory tokens
layout: v2
since: DF v23.0
id: audio-player
support: Token Map
accessibility: false
---

Uses the upstream A2UI native audio renderer with its container variables mapped to Design Factory surface, radius, and spacing tokens.

# Example

<df-demo-a2ui-audio-player />

# Prop mapping

| A2UI prop                    | Type                              | Notes                                                                                                    |
| ---------------------------- | --------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `url`                        | string or DynamicValue (required) | Rendered as `<audio src>` by the upstream component                                                      |
| `description`                | string or DynamicValue            | Rendered above the native audio control by the upstream component                                        |
| `@accessibility.label`       | string or dynamic value           | Rendered as `aria-label` on `<audio>`; without it, `aria-labelledby` points to the visible `description` |
| `@accessibility.description` | string or dynamic value           | Rendered as `aria-description` on `<audio>`                                                              |
| `weight`                     | number                            | Layout flex weight                                                                                       |

# Styling

| Variable                               | Value under `.df-a2ui-theme`                 | Upstream default                                           | Notes                                  |
| -------------------------------------- | -------------------------------------------- | ---------------------------------------------------------- | -------------------------------------- |
| `--a2ui-audioplayer-background`        | `--df-color-inert-neutral-subtle-background` | `transparent`                                              | Background of the player container.    |
| `--a2ui-audioplayer-border-radius`     | `--df-borderRadius-main-large`               | `0`                                                        | Corners of the player container.       |
| `--a2ui-audioplayer-padding`           | `--df-spacing-3`                             | `0`                                                        | Inner padding of the player container. |
| `--a2ui-audioplayer-description-color` | Not set                                      | `--a2ui-text-caption-color`, then `light-dark(#666, #aaa)` | Color of the visible description.      |

The gap between the description and the controls (`--a2ui-spacing-xs`, `.25rem` without the bridge) and the description size (`--a2ui-font-size-s`, `.875rem` without the bridge) come from the shared token bridge, which maps them to `--df-spacing-1` and `--df-typo-sizing-small`.

# Known gaps

A2UI 1.0 AudioPlayer does not expose autoplay, loop, muted, or controls props. The upstream renderer always shows native controls.
