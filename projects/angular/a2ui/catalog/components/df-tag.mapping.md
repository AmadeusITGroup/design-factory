# Tag extension mapping

`Tag` is a Design Factory proprietary A2UI extension. It is not portable to generic A2UI basic catalog renderers.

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

`type`, `appearance` and `size` are enums in the schema (`z.enum`) and take only the values listed above.
An unknown value fails schema validation, so it never reaches the renderer. These props cannot be
data-bound, and the renderer's own clamp to the default is only a defensive guard. The visible `text` is used as the required `aria-label` of
`df-tag`. The tag renders with `[closable]="false"`: it has no close control, no `Delete`/`Backspace`
shortcuts and no tab stop.

## Component variables

`Tag` is a Design Factory extension, not an upstream A2UI component, so no `--a2ui-tag-*` variable exists and the token bridge maps none. The look comes from `df-tag` and its Design Factory tokens, so style it as described on the Tag component page. `weight` is applied as an inline `flex` on `df-tag`.

## Known gaps

| Gap                                    | Reason                                                                                                                                                                                                                                                                                                                                          |
| -------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Removable / close interaction deferred | `df-tag` ships a close control (`closeRequested`), but the extension renders it with `[closable]="false"` because a removable tag is interaction. The close/remove behaviour is **deferred to the A2UI action model** rather than wired into this presentational extension; a future revision can add a `removable`/`action` pair like `Alert`. |
