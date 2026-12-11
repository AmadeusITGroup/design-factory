# Alert extension mapping

`Alert` is a Design Factory proprietary A2UI extension. It is not portable to generic A2UI basic catalog renderers.

| A2UI prop                    | Type                                                  | DF binding                       | Notes                                        |
| ---------------------------- | ----------------------------------------------------- | -------------------------------- | -------------------------------------------- |
| `title`                      | dynamic string                                        | `<df-alert-title>` content       | Required                                     |
| `details`                    | dynamic string                                        | `<df-alert-details>` content     | Optional                                     |
| `type`                       | `success` \| `info` \| `warning` \| `danger` \| `tip` | `[type]`                         | Defaults to `warning`                        |
| `appearance`                 | `default` \| `banner`                                 | `[appearance]`                   | Optional                                     |
| `size`                       | `sm` \| `md` \| `lg`                                  | `[size]`                         | Optional                                     |
| `expandable`                 | dynamic boolean                                       | `[expandable]`                   | Defaults to `false`                          |
| `expanded`                   | dynamic boolean                                       | `[expanded]`                     | Defaults to `false`                          |
| `@accessibility.label`       | dynamic string                                        | `aria-label` on `df-alert`       | On `df-alert`; adds `role="group"` when set. |
| `@accessibility.description` | dynamic string                                        | `aria-description` on `df-alert` | On `df-alert`; adds `role="group"` when set. |
| `weight`                     | number                                                | `[style.flex]` on the DF element | Layout flex weight.                          |

## CSS variables

No `--a2ui-alert-*` variables are mapped. `Alert` applies Design Factory component tokens directly.

## Known gaps

| Gap                           | Reason                                                                                                         |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Details content is plain text | The schema intentionally keeps `details` bindable text instead of nested child content for the first extension |
