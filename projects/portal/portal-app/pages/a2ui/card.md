---
category: containers
title: Card
description: A2UI Card component mapped to the Design Factory df-card component
layout: v2
since: DF v23.0
id: card
support: Override
accessibility: false
specification: /components/card
---

Renders the Design Factory [`df-card`](/components/card) component. The A2UI Card props map onto the DF card anatomy: `media` fills `dfCardMedia`, `title` / `subtitle` fill the `df-card-header`, `child` fills `df-card-body`, `caption` fills `df-card-caption`, and `actions` fills `df-card-actions`. Each section renders only when its prop is set. `title` and `subtitle` take plain text; `media`, `caption` and `actions` take A2UI child component ids. All of these are optional Design Factory additions to the upstream Card schema (which exposes only `child`), so a Card authored with just `child` renders unchanged.

# Example

<df-demo-a2ui-card />

# Prop mapping

| A2UI prop                    | Type                  | DF binding                      | Notes                                                   |
| ---------------------------- | --------------------- | ------------------------------- | ------------------------------------------------------- |
| `media`                      | string (component id) | `dfCardMedia`                   | DF extension; rendered above the header, edge to edge.  |
| `title`                      | dynamic string        | `df-card-header`                | DF extension; header is omitted when unset.             |
| `subtitle`                   | dynamic string        | `df-card-subtitle`              | DF extension; rendered inside the header after `title`. |
| `child`                      | string (component id) | `df-card-body`                  | Rendered as the main body content.                      |
| `caption`                    | string (component id) | `df-card-caption`               | DF extension; rendered inside the body after `child`.   |
| `actions`                    | string (component id) | `df-card-actions`               | DF extension; rendered below the body.                  |
| `@accessibility.label`       | dynamic string        | `aria-label` on `df-card`       | On `df-card`; adds `role="group"` when set.             |
| `@accessibility.description` | dynamic string        | `aria-description` on `df-card` | On `df-card`; adds `role="group"` when set.             |
| `weight`                     | number                | `[style.flex]` on `df-card`     | Layout flex weight.                                     |

# Styling

The `df-card` component carries the card's visual styling and Design Factory tokens (padding, border, radius, surface color) through its own styles, so the override ships no component-scoped styles and maps none of the upstream `--a2ui-card-*` variables.
