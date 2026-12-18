---
category: forms
title: Date Time Input
description: A2UI DateTimeInput component rendered with upstream date and time inputs and Design Factory tokens
layout: v2
since: DF v23.0
id: date-time-input
support: Token Map
accessibility: false
---

Uses the upstream A2UI date and time input renderer with input variables mapped to Design Factory tokens. DF has a legacy datepicker and ng-bootstrap has a timepicker, but there is no single Design Factory date and time component to wrap for the standard A2UI type.

# Example

<df-demo-a2ui-date-time-input />

# Prop mapping

| A2UI prop                    | Type                               | Notes                                                                                                                         |
| ---------------------------- | ---------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `value`                      | string or dynamic value (required) | Rendered as the date value, the time value, or both values split from an ISO date time string; picking a value writes it back |
| `enableDate`                 | boolean                            | Shows the native date input. Defaults to true, unless `enableTime` is true                                                    |
| `enableTime`                 | boolean                            | Shows the native time input. Defaults to false                                                                                |
| `min`                        | string or dynamic value            | Minimum of the date input (and of the time input, when the value has a time)                                                  |
| `max`                        | string or dynamic value            | Maximum of the date input (and of the time input, when the value has a time)                                                  |
| `label`                      | string or dynamic value            | Rendered above the native inputs, associated with the first input                                                             |
| `@checks`                    | array                              | Evaluated by A2UI: a failing rule marks the inputs `aria-invalid` and shows its message below them                            |
| `@accessibility.label`       | string or dynamic value            | `aria-label` on each native input; when date and time are both shown, also on the wrapping `role="group"`                     |
| `@accessibility.description` | string or dynamic value            | `aria-description` on the native input; when date and time are both shown, on the wrapping `role="group"`                     |
| `weight`                     | number                             | `flex` on the `a2ui-datetimeinput` element: layout flex weight                                                                |

# Styling

The upstream renderer reads these variables; `.df-a2ui-theme` maps them to Design Factory tokens. The last two keep their upstream default.

| A2UI variable                            | Value in `.df-a2ui-theme`                             | Upstream default                                    | Notes                                               |
| ---------------------------------------- | ----------------------------------------------------- | --------------------------------------------------- | --------------------------------------------------- |
| `--a2ui-datetimeinput-background`        | `--df-color-inert-neutral-main-background`            | `--a2ui-color-input`, then `#fff`                   | Aligns native inputs with the DF input surface      |
| `--a2ui-datetimeinput-color`             | `--df-color-inert-neutral-main-foreground`            | `--a2ui-color-on-input`, then `#333`                | Aligns native input text with DF foreground         |
| `--a2ui-datetimeinput-border`            | `1px solid var(--df-color-inert-neutral-main-border)` | `1px solid var(--a2ui-color-border, #ccc)`          | Uses the DF neutral border with a 1px width         |
| `--a2ui-datetimeinput-border-radius`     | `--df-borderRadius-main-medium`                       | `4px`                                               | Aligns native inputs with DF input corner radius    |
| `--a2ui-datetimeinput-padding`           | `--df-spacing-2`                                      | `8px`                                               | Uses compact DF input padding                       |
| `--a2ui-datetimeinput-label-font-size`   | `--df-typo-sizing-small`                              | `--a2ui-label-font-size`, then `--a2ui-font-size-s` | Matches the DF form label scale                     |
| `--a2ui-datetimeinput-label-font-weight` | `--df-typo-weight-regular`                            | `bold`                                              | Matches the existing A2UI TextField label token map |
| `--a2ui-datetimeinput-width`             | not set                                               | `100%`                                              | Width of the component                              |
| `--a2ui-datetimeinput-color-error`       | not set                                               | `red`                                               | Text color of validation messages                   |

# Limitations

A `df-override` wrapping `@design-factory/angular/datepicker` was assessed and deferred: that datepicker is date only, so it cannot honour `enableTime` without a lossy conversion, and it is an experimental compatibility entrypoint. The component stays token-mapped until a single Design Factory date-and-time component exists.

DF specific `DateInput` and `TimeInput` catalog extensions can provide richer picker behaviour later without changing the standard A2UI `DateTimeInput` contract.
