---
category: media
title: Video
description: A2UI Video component rendered with upstream native video renderer and Design Factory tokens
layout: v2
since: DF v23.0
id: video
support: Token Map
accessibility: false
---

Uses the upstream A2UI native video renderer with its radius variable mapped to a Design Factory radius token.

# Example

<df-demo-a2ui-video />

# Prop mapping

| A2UI prop                    | Type                              | Notes                                               |
| ---------------------------- | --------------------------------- | --------------------------------------------------- |
| `url`                        | string or DynamicValue (required) | Rendered as `<video src>` by the upstream component |
| `@accessibility.label`       | string or dynamic value           | Rendered as `aria-label` on `<video>`               |
| `@accessibility.description` | string or dynamic value           | Rendered as `aria-description` on `<video>`         |
| `weight`                     | number                            | Layout flex weight                                  |

# Styling

| Variable                     | Value under `.df-a2ui-theme`   | Upstream default | Notes                        |
| ---------------------------- | ------------------------------ | ---------------- | ---------------------------- |
| `--a2ui-video-border-radius` | `--df-borderRadius-main-large` | `0`              | Corners of the native video. |

# Known gaps

A2UI 1.0 Video exposes `posterUrl` but does not expose autoplay, loop, muted, or controls props. The upstream renderer always shows native controls.
