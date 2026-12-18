---
category: forms
title: Slider
description: A2UI Slider component mapped to Design Factory slider
layout: v2
since: DF v23.0
id: slider
support: Override
accessibility: false
specification: /components/slider
---

Renders as `df-slider` from `@design-factory/angular/slider`.

# Example

<df-demo-a2ui-slider />

# Prop mapping

| A2UI prop                    | Type                    | DF binding                                                                                          | Notes                                                                                          |
| ---------------------------- | ----------------------- | --------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `label`                      | string or dynamic value | `<label>` + `[ariaLabelledBy]`                                                                      | Visible label, associated with the slider handle                                               |
| `min`                        | number                  | `[min]`                                                                                             | Minimum value of the slider                                                                    |
| `max`                        | number (required)       | `[max]`                                                                                             | Maximum value of the slider                                                                    |
| `value`                      | number (required)       | `[value]` + `(valueChange)`                                                                         | Scalar value; moving the slider calls `onUpdate`                                               |
| `steps`                      | integer                 | `[stepSize]`                                                                                        | Number of divisions; unit is `(max - min) / steps`                                             |
| `valueText`                  | string or dynamic value | `[ariaValueText]`                                                                                   | DF extension; optional. `{value}` stands for the number, e.g. `{value}%` is announced as `65%` |
| `disabled`                   | boolean                 | `[disabled]`                                                                                        | DF extension; optional, the slider cannot be moved. Disable only with a clear reason           |
| `readonly`                   | boolean                 | `[readonly]`                                                                                        | DF extension; optional, the value stays focusable but cannot change                            |
| `@accessibility.label`       | string or dynamic value | `[ariaLabel]` of `df-slider` (names the slider handle; replaces the visible-label `ariaLabelledBy`) | Forwarded through the DF control API: the focusable element is the internal handle.            |
| `@accessibility.description` | string or dynamic value | `[aria-describedby]` of `df-slider`, pointing to a visually hidden element                          | Forwarded through the DF control API.                                                          |
| `weight`                     | number                  | `[style.flex]` on the wrapper `div` around the label and `df-slider`                                | Layout flex weight; the host is `display: contents`, so the wrapper is the flex item           |

# Styling

No `--a2ui-*` variable affects this component: `df-slider` applies Design Factory tokens directly, so the upstream `--a2ui-slider-*` variables are not mapped.

# Limitations

- `isValid` is accepted but not surfaced yet; the slider stays editable when validation fails (it is not disabled) so the user can correct the value
