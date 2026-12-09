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

| A2UI prop                    | Type                                                                                                          | DF binding                       | Notes                                                                |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------- | -------------------------------- | -------------------------------------------------------------------- |
| `text`                       | dynamic string                                                                                                | `<df-badge>` content             | Required. The badge label.                                           |
| `type`                       | `success` \| `info` \| `warning` \| `danger` \| `neutral` \| `tip` \| `chromatic1` \| `chromatic2` \| `white` | `[type]`                         | Defaults to `info`. Other values are rejected by schema validation.  |
| `appearance`                 | `solid` \| `dot`                                                                                              | `[appearance]`                   | Defaults to `solid`. Other values are rejected by schema validation. |
| `size`                       | `sm` \| `md` \| `lg`                                                                                          | `[size]`                         | Defaults to `md`. Other values are rejected by schema validation.    |
| `@accessibility.label`       | string or dynamic value                                                                                       | `aria-label` on `df-badge`       | On `df-badge`; adds `role="group"` when set.                         |
| `@accessibility.description` | string or dynamic value                                                                                       | `aria-description` on `df-badge` | On `df-badge`; adds `role="group"` when set.                         |
| `weight`                     | number                                                                                                        | `[style.flex]` on `df-badge`     | Layout flex weight.                                                  |

# Styling

`Badge` is a Design Factory extension, not an upstream A2UI component, so no `--a2ui-badge-*` variable exists and the token bridge maps none. The look comes from `df-badge` and its Design Factory tokens, so style it as described on the Badge component page. `weight` is applied as an inline `flex` on `df-badge`.

# Limitations

| Limitation                                   | Reason                                     |
| -------------------------------------------- | ------------------------------------------ |
| Generic A2UI renderers cannot render `Badge` | This is a Design Factory catalog extension |
| Badge is read-only                           | `df-badge` has no interaction              |
