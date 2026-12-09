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

`Tag` extends the A2UI basic catalog with a Design Factory only metadata label. This component is not portable to generic A2UI renderers.

# Example

<df-demo-a2ui-tag />

# Prop mapping

| A2UI prop                    | Type                                                                                                          | DF binding                     | Notes                                                               |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------- | ------------------------------ | ------------------------------------------------------------------- |
| `text`                       | dynamic string                                                                                                | `<df-tag>` content             | Required. The tag label and its accessible name.                    |
| `type`                       | `success` \| `info` \| `warning` \| `danger` \| `neutral` \| `tip` \| `chromatic1` \| `chromatic2` \| `white` | `[type]`                       | Defaults to `info`. Other values are rejected by schema validation. |
| `appearance`                 | `soft` \| `outline`                                                                                           | `[appearance]`                 | Defaults to `soft`. Other values are rejected by schema validation. |
| `size`                       | `md` \| `lg`                                                                                                  | `[size]`                       | Defaults to `md`. Other values are rejected by schema validation.   |
| `disabled`                   | dynamic boolean                                                                                               | `[disabled]`                   | Defaults to `false`.                                                |
| `@accessibility.label`       | string or dynamic value                                                                                       | `aria-label` on `df-tag`       | On `df-tag`, which is already `role="group"`; defaults to `text`.   |
| `@accessibility.description` | string or dynamic value                                                                                       | `aria-description` on `df-tag` | On `df-tag`.                                                        |
| `weight`                     | number                                                                                                        | `[style.flex]` on `df-tag`     | Layout flex weight.                                                 |

# Styling

`Tag` is a Design Factory extension, not an upstream A2UI component, so no `--a2ui-tag-*` variable exists and the token bridge maps none. The look comes from `df-tag` and its Design Factory tokens, so style it as described on the Tag component page. `weight` is applied as an inline `flex` on `df-tag`.

# Limitations

| Limitation                                 | Reason                                                                                                                                                                                                                                                                                                                                          |
| ------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Generic A2UI renderers cannot render `Tag` | This is a Design Factory catalog extension                                                                                                                                                                                                                                                                                                      |
| Removable / close interaction deferred     | `df-tag` ships a close control (`closeRequested`), but the extension renders it with `[closable]="false"` because a removable tag is interaction. The close/remove behaviour is **deferred to the A2UI action model** rather than wired into this presentational extension; a future revision can add a `removable`/`action` pair like `Alert`. |
