---
category: media
title: Icon
description: A2UI Icon component mapped to Design Factory icon component
layout: v2
since: DF v23.0
id: icon
support: Override
accessibility: false
specification: /components/icon
---

Renders as `<df-icon>` from `@design-factory/angular/icon`. Standard A2UI icon names map to Font Awesome classes, and custom SVG paths use the DF vector configuration, through the `[icon]` input of `df-icon`.

# Example

<df-demo-a2ui-icon />

# Prop mapping

| A2UI prop                    | Type                                              | DF binding                      | Notes                                                                                                                                                                                    |
| ---------------------------- | ------------------------------------------------- | ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`                       | string, `{ svgPath }` or `{ "@path" }` (required) | `[class]` or `[icon]` (SVG)     | Standard names map to Font Awesome classes; `{ svgPath }` renders a literal SVG path through the `df-icon` vector configuration; `{ "@path": "/..." }` binds the name to the data model. |
| `@accessibility.label`       | string or dynamic value                           | `aria-label` on `df-icon`       | On `df-icon`; a nonempty label gives the icon `role="img"`, otherwise it is `aria-hidden="true"`.                                                                                        |
| `@accessibility.description` | string or dynamic value                           | `aria-description` on `df-icon` | On `df-icon`; a description alone does not name the icon, so it stays `aria-hidden="true"` without a label.                                                                              |
| `weight`                     | number                                            | `[style.flex]` on `df-icon`     | Layout flex weight.                                                                                                                                                                      |

# Styling

The override renders `df-icon`, so it does not read the upstream `--a2ui-icon-size`, `--a2ui-icon-color`, `--a2ui-icon-font-family` or `--a2ui-icon-font-variation-settings` variables. The icon takes its size from the surrounding `font-size` and its color from the surrounding text color (`currentColor`); a custom SVG path fills the icon box and is filled with `currentColor`.
