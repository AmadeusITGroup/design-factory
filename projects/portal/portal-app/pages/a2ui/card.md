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

| A2UI prop                    | Type                                           | DF binding                                                               | Notes                                                                                                                             |
| ---------------------------- | ---------------------------------------------- | ------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------- |
| `media`                      | string (component id)                          | `dfCardMedia`                                                            | DF extension; rendered above the header, edge to edge.                                                                            |
| `title`                      | dynamic string                                 | `df-card-header`                                                         | DF extension; header is omitted when unset.                                                                                       |
| `subtitle`                   | dynamic string                                 | `df-card-subtitle`                                                       | DF extension; rendered inside the header after `title`.                                                                           |
| `child`                      | string (component id)                          | `df-card-body`                                                           | Rendered as the main body content.                                                                                                |
| `caption`                    | string (component id)                          | `df-card-caption`                                                        | DF extension; rendered inside the body after `child`.                                                                             |
| `actions`                    | string (component id)                          | `df-card-actions`                                                        | DF extension; rendered below the body.                                                                                            |
| `variant`                    | `default` \| `button` \| `checkbox` \| `radio` | `df-card`, `button[dfCardButton]`, `df-card-checkbox` or `df-card-radio` | Optional, defaults to `default`. The other variants render media, header and body only: `actions` is ignored.                     |
| `action`                     | `{ event }` \| `{ functionCall }`              | `(click)` on the card button                                             | Used by `button`.                                                                                                                 |
| `checked`                    | dynamic boolean                                | `[(checked)]`                                                            | Used by `checkbox`; bind it to a data model path.                                                                                 |
| `value`                      | string                                         | `[value]` of `df-card-radio`                                             | Used by `radio`: this card's option.                                                                                              |
| `selectedValue`              | dynamic string                                 | `[(value)]` of `df-card-radio-group`                                     | Used by `radio`: bind every sibling card to the same path. Siblings share one native radio name, so arrow keys move between them. |
| `disabled`                   | dynamic boolean                                | `[disabled]`                                                             | Used by `button`, `checkbox` and `radio`.                                                                                         |
| `hideIndicator`              | boolean                                        | `[hideCheckboxButton]` / `[hideRadioButton]`                             | Used by `checkbox` and `radio`. A card without `title` never shows its indicator.                                                 |
| `@accessibility.label`       | dynamic string                                 | `aria-label` on `df-card`                                                | On `df-card`; adds `role="group"` when set.                                                                                       |
| `@accessibility.description` | dynamic string                                 | `aria-description` on `df-card`                                          | On `df-card`; adds `role="group"` when set.                                                                                       |
| `weight`                     | number                                         | `[style.flex]` on `df-card`                                              | Layout flex weight.                                                                                                               |

# Variants

`variant` follows the DF card guidelines. A `button` card is one interaction target for a single destination or action, a `checkbox` card is one of several independent choices and a `radio` card is one of a set of mutually exclusive choices. DF forbids interactive content inside these cards, so they do not render `actions`: keep `child` and `caption` to plain content.

For `checkbox` and `radio` cards, `@accessibility.label` names the native input, and `@accessibility.description` is not forwarded. Without it the `title` names the input. Give each selectable card a `title`.

<df-demo-a2ui-card-variants />

# Styling

The `df-card` component carries the card's visual styling and Design Factory tokens (padding, border, radius, surface color) through its own styles, so the override ships no component-scoped styles and maps none of the upstream `--a2ui-card-*` variables.
