---
category: feedback
title: Alert
description: DF proprietary A2UI Alert extension rendered with Design Factory Alert
layout: v2
since: DF v23.0
id: alert
support: Extension
accessibility: false
specification: /components/alert
---

`Alert` extends the A2UI basic catalog with a Design Factory only feedback message component. This component is not portable to generic A2UI renderers.

# Example

<df-demo-a2ui-alert />

# Prop mapping

| A2UI prop                    | Type                                                  | DF binding                       | Notes                                        |
| ---------------------------- | ----------------------------------------------------- | -------------------------------- | -------------------------------------------- |
| `title`                      | dynamic string                                        | `<df-alert-title>` content       | Required.                                    |
| `details`                    | dynamic string                                        | `<df-alert-details>` content     | Optional.                                    |
| `type`                       | `success` \| `info` \| `warning` \| `danger` \| `tip` | `[type]`                         | Defaults to `warning`.                       |
| `appearance`                 | `default` \| `banner`                                 | `[appearance]`                   | Optional.                                    |
| `size`                       | `sm` \| `md` \| `lg`                                  | `[size]`                         | Optional.                                    |
| `expandable`                 | dynamic boolean                                       | `[expandable]`                   | Defaults to `false`.                         |
| `expanded`                   | dynamic boolean                                       | `[expanded]`                     | Defaults to `false`.                         |
| `@accessibility.label`       | dynamic string                                        | `aria-label` on `df-alert`       | On `df-alert`; adds `role="group"` when set. |
| `@accessibility.description` | dynamic string                                        | `aria-description` on `df-alert` | On `df-alert`; adds `role="group"` when set. |
| `weight`                     | number                                                | `[style.flex]` on `df-alert`     | Layout flex weight.                          |
| `dismissible`                | not in the schema                                     | `[dismissible]`                  | Always `false`.                              |

# Limitations

| Limitation                                   | Reason                                                                    |
| -------------------------------------------- | ------------------------------------------------------------------------- |
| Generic A2UI renderers cannot render `Alert` | This is a Design Factory catalog extension                                |
| Details content is plain text                | The first extension schema uses bindable strings instead of child content |
