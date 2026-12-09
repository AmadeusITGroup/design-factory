# Tag extension mapping

`Tag` is a Design Factory proprietary A2UI extension. It is not portable to generic A2UI basic catalog renderers.

| A2UI prop                    | Type                                                                                                          | DF binding                     | Notes                                                             |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------- | ------------------------------ | ----------------------------------------------------------------- |
| `text`                       | dynamic string                                                                                                | `<df-tag>` content             | Required. The tag label and its accessible name.                  |
| `type`                       | `success` \| `info` \| `warning` \| `danger` \| `neutral` \| `tip` \| `chromatic1` \| `chromatic2` \| `white` | `[type]`                       | Defaults to `info`. Clamped to a safe fallback.                   |
| `appearance`                 | `soft` \| `outline`                                                                                           | `[appearance]`                 | Defaults to `soft`. Clamped to a safe fallback.                   |
| `size`                       | `md` \| `lg`                                                                                                  | `[size]`                       | Defaults to `md`. Clamped to a safe fallback.                     |
| `disabled`                   | dynamic boolean                                                                                               | `[disabled]`                   | Defaults to `false`.                                              |
| `@accessibility.label`       | string or dynamic value                                                                                       | `aria-label` on `df-tag`       | On `df-tag`, which is already `role="group"`; defaults to `text`. |
| `@accessibility.description` | string or dynamic value                                                                                       | `aria-description` on `df-tag` | On `df-tag`.                                                      |
| `weight`                     | number                                                                                                        | `[style.flex]` on `df-tag`     | Layout flex weight.                                               |

Enum props are plain strings in the schema and are clamped in the renderer to the supported Design
Factory values with a safe fallback. The visible `text` is used as the required `aria-label` of
`df-tag`. The tag renders with `[closable]="false"`: it has no close control, no `Delete`/`Backspace`
shortcuts and no tab stop.

## Component variables

`Tag` is a Design Factory extension, not an upstream A2UI component, so no `--a2ui-tag-*` variable exists and the token bridge maps none. The look comes from `df-tag` and its Design Factory tokens, so style it as described on the Tag component page. `weight` is applied as an inline `flex` on `df-tag`.

## Known gaps

| Gap                                    | Reason                                                                                                                                                                                                                                                                                                                                          |
| -------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Removable / close interaction deferred | `df-tag` ships a close control (`closeRequested`), but the extension renders it with `[closable]="false"` because a removable tag is interaction. The close/remove behaviour is **deferred to the A2UI action model** rather than wired into this presentational extension; a future revision can add a `removable`/`action` pair like `Alert`. |
