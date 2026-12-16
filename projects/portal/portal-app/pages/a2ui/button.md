---
category: actions
title: Button
description: A2UI Button component mapped to the Design Factory button directive
layout: v2
since: DF v23.0
id: button
support: Override
accessibility: false
specification: /components/button
---

Renders a native `button[dfButton]` from `@design-factory/angular/button`. The A2UI `child` is the button content and the `action` is dispatched through the surface when the button is clicked.

# Example

<df-demo-a2ui-button />

# Prop mapping

| A2UI prop                    | Type                                     | DF binding                                 | Notes                                                                                                      |
| ---------------------------- | ---------------------------------------- | ------------------------------------------ | ---------------------------------------------------------------------------------------------------------- |
| `variant`                    | `"default" \| "primary" \| "borderless"` | `[variant]` + `[appearance]`               | See the variant table below.                                                                               |
| `child`                      | component id                             | `<a2ui-v09-component-host [componentKey]>` | Required. Rendered inside the button.                                                                      |
| `status`                     | `danger`                                 | `[variant]` `danger`                       | Optional Design Factory addition. Marks a destructive action and keeps the appearance chosen by `variant`. |
| `action`                     | `{ event } \| { functionCall }`          | `(click)` handler                          | Required. Resolved with the data context and dispatched on the surface.                                    |
| `@checks`                    | array                                    | `[disabled]`                               | The button is disabled when the checks fail.                                                               |
| `@accessibility.label`       | string or dynamic value                  | `aria-label` on the `button`               | On the `button` (native role, no `role="group"`).                                                          |
| `@accessibility.description` | string or dynamic value                  | `aria-description` on the `button`         | On the `button` (native role, no `role="group"`).                                                          |
| `weight`                     | number                                   | `[style.flex]` on the `button`             | Layout flex weight.                                                                                        |

With `status: "danger"`, the DF variant is `danger` for every A2UI variant, and the appearance is unchanged.

| A2UI variant | DF variant | DF appearance |
| ------------ | ---------- | ------------- |
| `primary`    | `primary`  | `solid`       |
| `default`    | `neutral`  | `outline`     |
| `borderless` | `neutral`  | `text`        |

# Accessibility and guidelines

- Give a button that holds only an `Icon` an accessible name with `@accessibility.label`. The renderer logs a warning in development mode when it is missing.
- When the `@checks` disable a button, explain why in nearby content, such as a `Text` or an `Alert`, as the [Button guidelines](/components/button) ask.
- Use one `primary` (solid) button per view. `default` is the outline button for secondary actions.

# Styling

The upstream `--a2ui-button-*` variables (`--a2ui-button-background`, `--a2ui-button-border`, `--a2ui-button-border-radius`, `--a2ui-button-box-shadow`, `--a2ui-button-font-weight`, `--a2ui-button-margin` and `--a2ui-button-padding`) are not mapped: `dfButton` applies Design Factory tokens directly.

The token bridge does not include the Button stylesheet, which sets the Text foreground inside DF buttons. Import it next to the token bridge:

```scss
@use '@design-factory/a2ui/components/button';
```
