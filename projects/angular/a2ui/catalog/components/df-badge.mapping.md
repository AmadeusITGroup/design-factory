# Badge extension mapping

`Badge` is a Design Factory proprietary A2UI extension. It is not portable to generic A2UI basic catalog renderers.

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

`type`, `appearance` and `size` are enums in the schema (`z.enum`) and take only the values listed above.
An unknown value fails schema validation, so it never reaches the renderer. These props cannot be
data-bound, and the renderer's own clamp to the default is only a defensive guard.

## Component variables

`Badge` is a Design Factory extension, not an upstream A2UI component, so no `--a2ui-badge-*` variable exists and the token bridge maps none. The look comes from `df-badge` and its Design Factory tokens, so style it as described on the Badge component page. `weight` is applied as an inline `flex` on a wrapper `div`, so the inline `df-badge` keeps its own size.

`dot` and `white` follow the Badge guidelines: `dot` is for dynamic states only (Active, Pending, Failed), never for categorization, and `white` is for dark or image backgrounds only. `df-badge` has no API that can check either, so the catalog documents the rule (in the schema descriptions too) and does not enforce it. A `text` bound to the data model is rendered with `role="status"`, so a change is announced; a literal `text` stays plain text.

## Long text

Following the Badge guidelines, a `text` longer than 30 characters (spaces included) is cut to its first 30 characters followed by an ellipsis, and the full text appears in a `dfTooltip`. A tooltip needs a focusable host, so a truncated badge is added to the tab order (`tabindex="0"`); a badge that fits stays a non-focusable, read-only element.

## Known gaps

| Gap                | Reason                                                               |
| ------------------ | -------------------------------------------------------------------- |
| Badge is read-only | `df-badge` is a presentational status indicator with no interaction. |
