# Alert extension mapping

`Alert` is a Design Factory proprietary A2UI extension. It is not portable to generic A2UI basic catalog renderers.

| A2UI prop                    | Type                                                  | DF binding                       | Notes                                        |
| ---------------------------- | ----------------------------------------------------- | -------------------------------- | -------------------------------------------- |
| `title`                      | dynamic string                                        | `<df-alert-title>` content       | Required                                     |
| `details`                    | dynamic string                                        | `<df-alert-details>` content     | Optional                                     |
| `type`                       | `success` \| `info` \| `warning` \| `danger` \| `tip` | `[type]`                         | Unset leaves the DF default, `warning`       |
| `appearance`                 | `default` \| `banner`                                 | `[appearance]`                   | Optional                                     |
| `size`                       | `sm` \| `md` \| `lg`                                  | `[size]`                         | Optional                                     |
| `expandable`                 | dynamic boolean                                       | `[expandable]`                   | Defaults to `false`                          |
| `expanded`                   | dynamic boolean                                       | `[expanded]`                     | Defaults to `false`                          |
| `dismissible`                | dynamic boolean                                       | `[dismissible]`                  | Defaults to `false`. Ignored for `danger`    |
| `action`                     | `{ event }` \| `{ functionCall }`                     | `(closed)` handler               | Dispatched once the alert is dismissed       |
| `@accessibility.label`       | dynamic string                                        | `aria-label` on `df-alert`       | On `df-alert`; adds `role="group"` when set. |
| `@accessibility.description` | dynamic string                                        | `aria-description` on `df-alert` | On `df-alert`; adds `role="group"` when set. |
| `weight`                     | number                                                | `[style.flex]` on the DF element | Layout flex weight.                          |

## CSS variables

No `--a2ui-alert-*` variables are mapped. `Alert` applies Design Factory component tokens directly.

## Known gaps

| Gap                                 | Reason                                                                                                         |
| ----------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `danger` alerts cannot be dismissed | DF guidelines keep an error alert visible until the problem is resolved                                        |
| Details content is plain text       | The schema intentionally keeps `details` bindable text instead of nested child content for the first extension |
