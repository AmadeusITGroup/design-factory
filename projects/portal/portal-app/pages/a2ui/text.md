---
category: media
title: Text
description: A2UI Text component with Design Factory typography tokens
layout: v2
since: DF v23.0
id: text
support: Themed
accessibility: false
---

Uses the upstream A2UI Text renderer with Design Factory typography and link tokens applied via CSS variables.

# Example

<df-demo-a2ui-text />

# Prop mapping

| A2UI prop                    | Type                              | Notes                                                                               |
| ---------------------------- | --------------------------------- | ----------------------------------------------------------------------------------- |
| `text`                       | string or DynamicValue (required) | Rendered as markdown                                                                |
| `variant`                    | `"caption" \| "body"`             | Applied as CSS class by upstream                                                    |
| `@accessibility.label`       | string or dynamic value           | Rendered as `aria-label` on the body or caption span, which also gets `role="note"` |
| `@accessibility.description` | string or dynamic value           | Rendered as `aria-description` on the body or caption span                          |
| `weight`                     | number                            | Layout flex weight                                                                  |

# Styling

| Variable                    | Value under `.df-a2ui-theme`                 | Upstream default             | Notes                                                                                                                                                                                                                                                                                                |
| --------------------------- | -------------------------------------------- | ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--a2ui-text-color-text`    | Not set                                      | `--a2ui-color-on-background` | Text color of the `body` variant. The bridge maps `--a2ui-color-on-background` to `--df-color-inert-neutral-main-foreground`.                                                                                                                                                                        |
| `--a2ui-text-caption-color` | `--df-color-subtext-foreground`              | `light-dark(#666, #aaa)`     | Text color of the `caption` variant.                                                                                                                                                                                                                                                                 |
| `--a2ui-text-a-color`       | `--df-link-color-primary-default-foreground` | `inherit`                    | Color of Markdown links.                                                                                                                                                                                                                                                                             |
| `--a2ui-text-a-font-weight` | `--df-typo-weight-regular`                   | `inherit`                    | Font weight of Markdown links.                                                                                                                                                                                                                                                                       |
| `--a2ui-font-family-title`  | `--df-typo-font-primaryFamily`               | `inherit`                    | Font family of Markdown headings.                                                                                                                                                                                                                                                                    |
| `--a2ui-text-margin`        | `--a2ui-spacing-m` (`--df-spacing-3`)        | `0`                          | Margin of the paragraphs, headings, lists, quotes and code blocks rendered from Markdown. Bridged to the private `--_a2ui-text-margin` the renderer reads, on the Text element itself, so it can be overridden on a surface or on a single Text; Texts inside a Button keep the Button's `0` margin. |

The font sizes (`--a2ui-font-size-m` for `body`, `--a2ui-font-size-xs` for `caption`) and `--a2ui-line-height-body` (`1.5`) come from the shared token bridge.
