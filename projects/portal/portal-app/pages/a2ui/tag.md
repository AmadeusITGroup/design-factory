---
category: actions
title: Tag
description: DF proprietary A2UI Tag extension rendered with Design Factory Tag
layout: v2
since: DF v23.0
id: tag
support: Extension
accessibility: false
specification: /components/tag
---

`Tag` extends the A2UI basic catalog with a Design Factory only metadata label that is either removable or clickable: closing a removable tag fires the optional `action` and hides it, and clicking an actionable tag fires its `action`. A static label is not a Tag, use a Badge. This component is not portable to generic A2UI renderers.

# Example

<df-demo-a2ui-tag />

# Prop mapping

| A2UI prop                    | Type                                                                                                          | DF binding                             | Notes                                                                                                                                                 |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------- | -------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `text`                       | dynamic string                                                                                                | `<df-tag>` / `<df-tag-button>` content | Required. The tag label, truncated after 30 characters; the full text starts its accessible name.                                                     |
| `type`                       | `success` \| `info` \| `warning` \| `danger` \| `neutral` \| `tip` \| `chromatic1` \| `chromatic2` \| `white` | `[type]`                               | Defaults to `info`. Other values are rejected by schema validation.                                                                                   |
| `appearance`                 | `soft` \| `outline`                                                                                           | `[appearance]`                         | Defaults to `soft`. Other values are rejected by schema validation.                                                                                   |
| `size`                       | `md` \| `lg`                                                                                                  | `[size]`                               | Defaults to `md`. Other values are rejected by schema validation.                                                                                     |
| `mode`                       | `closable` \| `actionable`                                                                                    | `<df-tag>` or `<df-tag-button>`        | Defaults to `closable`. `actionable` renders a clickable `df-tag-button` with no close control.                                                       |
| `action`                     | A2UI action                                                                                                   | `(closeRequested)` or `(click)`        | Optional when `closable` (dispatched on close, with `closed: true` in the event context). Needed when `actionable`: it is the tag's only interaction. |
| `disabled`                   | dynamic boolean                                                                                               | `[disabled]`                           | Defaults to `false`.                                                                                                                                  |
| `@accessibility.label`       | string or dynamic value                                                                                       | `aria-label` on the tag                | Defaults to `text`. The name always ends with "Press Delete to remove" (`closable`) or "Press Enter to select" (`actionable`).                        |
| `@accessibility.description` | string or dynamic value                                                                                       | `aria-description` on the tag          | On `df-tag` or `df-tag-button`.                                                                                                                       |
| `weight`                     | number                                                                                                        | `[style.flex]` on a wrapper `div`      | Layout flex weight.                                                                                                                                   |

# Closable and actionable tags

Following the Tag guidelines, a tag is either closable or actionable, never both, and it always has an interaction:

- `closable` (default) renders `df-tag` with its close control, as described below.
- `actionable` renders `df-tag-button`, a clickable tag with no close control. Clicking it, or pressing `Enter` or `Space`, dispatches `action`. An actionable tag without an `action` has no interaction, so the renderer logs a warning in development mode.

A static label is not a Tag: use a Badge for it.

# Truncation

Following the Tag guidelines, a `text` longer than 30 characters (spaces included) is cut to its first 30 characters followed by an ellipsis, and the full text appears in a `dfTooltip`. Both kinds of tag are already focusable, so the tooltip is reachable by keyboard without changing the tab order.

# Close behaviour

In `closable` mode `df-tag` always renders its close control. Clicking it, or pressing `Delete` or `Backspace` on the focused tag, emits `closeRequested`. The renderer then dispatches the optional `action` (event context `closed: true`) and hides the tag locally, so closing has a visible effect even without an `action`. As the tag leaves the DOM, the focus moves to the next focusable element on the page, or to the previous one when none follows, instead of dropping back to the page body. The agent can also remove the component through the data model. A disabled tag neither dispatches the action nor hides.

# Styling

`Tag` is a Design Factory extension, not an upstream A2UI component, so no `--a2ui-tag-*` variable exists and the token bridge maps none. The look comes from `df-tag` and its Design Factory tokens, so style it as described on the Tag component page. `weight` is applied as an inline `flex` on a wrapper `div`, so the inline `df-tag` keeps its own size.

# Limitations

| Limitation                                 | Reason                                     |
| ------------------------------------------ | ------------------------------------------ |
| Generic A2UI renderers cannot render `Tag` | This is a Design Factory catalog extension |
