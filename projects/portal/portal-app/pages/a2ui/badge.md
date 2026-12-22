---
category: feedback
title: Badge
description: DF proprietary A2UI Badge extension rendered with Design Factory Badge
layout: v2
since: DF v23.0
id: badge
support: Extension
accessibility: false
specification: /components/badge
---

`Badge` extends the A2UI basic catalog with a Design Factory only read-only status indicator. This component is not portable to generic A2UI renderers.

# Example

<df-demo-a2ui-badge />

# Prop mapping

| A2UI prop                    | Type                                                                                                          | DF binding                        | Notes                                                                                                                                                     |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------- | --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `text`                       | dynamic string                                                                                                | `<df-badge>` content              | Required. The badge label, truncated after 30 characters.                                                                                                 |
| `type`                       | `success` \| `info` \| `warning` \| `danger` \| `neutral` \| `tip` \| `chromatic1` \| `chromatic2` \| `white` | `[type]`                          | Defaults to `info`. Use `white` only on dark or image backgrounds. Other values are rejected by schema validation.                                        |
| `appearance`                 | `solid` \| `dot`                                                                                              | `[appearance]`                    | Defaults to `solid`. Use `dot` only for dynamic states (Active, Pending, Failed), not for categorization. Other values are rejected by schema validation. |
| `iconClass`                  | string                                                                                                        | `<df-icon>` before the text       | Optional Font Awesome classes of a decorative leading icon (hidden from assistive technologies).                                                          |
| `size`                       | `sm` \| `md` \| `lg`                                                                                          | `[size]`                          | Defaults to `md`. Other values are rejected by schema validation.                                                                                         |
| `@accessibility.label`       | string or dynamic value                                                                                       | `aria-label` on `df-badge`        | On `df-badge`; adds `role="group"` when set (`role="status"` when `text` is bound).                                                                       |
| `@accessibility.description` | string or dynamic value                                                                                       | `aria-description` on `df-badge`  | On `df-badge`; adds `role="group"` when set (`role="status"` when `text` is bound).                                                                       |
| `weight`                     | number                                                                                                        | `[style.flex]` on a wrapper `div` | Layout flex weight.                                                                                                                                       |

# Styling

`Badge` is a Design Factory extension, not an upstream A2UI component, so no `--a2ui-badge-*` variable exists and the token bridge maps none. The look comes from `df-badge` and its Design Factory tokens, so style it as described on the Badge component page. `weight` is applied as an inline `flex` on a wrapper `div`, so the inline `df-badge` keeps its own size.

`dot` and `white` follow the Badge guidelines: `dot` is for dynamic states only (Active, Pending, Failed), never for categorization, and `white` is for dark or image backgrounds only. `df-badge` has no API that can check either, so the catalog documents the rule (in the schema descriptions too) and does not enforce it. A `text` bound to the data model is rendered with `role="status"`, so a change is announced; a literal `text` stays plain text.

Following the Badge guidelines, a `text` longer than 30 characters (spaces included) is cut to its first 30 characters followed by an ellipsis, and the full text appears in a `dfTooltip`. A tooltip needs a focusable host, so a truncated badge is added to the tab order (`tabindex="0"`); a badge that fits stays a non-focusable, read-only element.

# Limitations

| Limitation                                   | Reason                                     |
| -------------------------------------------- | ------------------------------------------ |
| Generic A2UI renderers cannot render `Badge` | This is a Design Factory catalog extension |
| Badge is read-only                           | `df-badge` has no interaction              |
