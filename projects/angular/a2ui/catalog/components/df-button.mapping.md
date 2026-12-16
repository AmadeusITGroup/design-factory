# A2UI Button (1.0) to DF mapping

Component file: `df-button.component.ts`
A2UI Api name: `Button` (ButtonApi.name)
Catalog key: `button`
DF component: `button[dfButton]` from `@design-factory/angular/button`

## Prop mapping

| A2UI prop                    | Type                                     | DF binding                                 | Notes                                                                                              |
| ---------------------------- | ---------------------------------------- | ------------------------------------------ | -------------------------------------------------------------------------------------------------- |
| `variant`                    | `"default" \| "primary" \| "borderless"` | `[variant]` + `[appearance]`               | See variant table below                                                                            |
| `status` _(DF-extended)_     | `danger`                                 | `[variant]` `danger`                       | Destructive action; keeps the appearance chosen by `variant`                                       |
| `child`                      | `string` (component key)                 | `<a2ui-v09-component-host [componentKey]>` | Renders child component inside the button                                                          |
| `action`                     | `{ event } \| { functionCall }`          | `(click)` handler                          | Resolved via DataContext.resolveAction, dispatched via surface.dispatchAction                      |
| `@checks`                    | array                                    | `[disabled]`                               | Upstream derives an `isValid` bound property from checks; button is disabled when isValid is false |
| `@accessibility.label`       | string or dynamic value                  | `aria-label` on the button                 | On the `df-` button element (`a2uiAccessibilityTarget`); a native button needs no `role`           |
| `@accessibility.description` | string or dynamic value                  | `aria-description` on the button           | On the button element                                                                              |
| `weight`                     | number                                   | `[style.flex]` on the button               | Layout flex weight                                                                                 |

## Variant mapping

`status: "danger"` replaces the DF variant by `danger` for every A2UI variant and keeps the appearance.

| A2UI variant | DF variant | DF appearance |
| ------------ | ---------- | ------------- |
| `primary`    | `primary`  | `solid`       |
| `default`    | `neutral`  | `outline`     |
| `borderless` | `neutral`  | `text`        |

## Guidelines

- An icon-only button (child is an `Icon`) needs `@accessibility.label`; the renderer logs a warning in development mode when it is missing.
- A button disabled by `@checks` has no built-in explanation: pair it with a `Text` or `Alert` saying why, as the Button guidelines ask.

## Component variables

The upstream `--a2ui-button-*` variables (`--a2ui-button-background`, `--a2ui-button-border`,
`--a2ui-button-border-radius`, `--a2ui-button-box-shadow`, `--a2ui-button-font-weight`,
`--a2ui-button-margin` and `--a2ui-button-padding`) are intentionally not mapped. DfButton applies
Design Factory tokens directly, so no token bridge entry is needed for this component. The
`components/button` stylesheet only forwards the DF button foreground to the Text label.
