# A2UI DateTimeInput (1.0) token map

Partial: `@design-factory/a2ui/components/date-time-input`
A2UI Api name: `DateTimeInput` (DateTimeInputApi.name)
Catalog key: `dateTimeInput`
Outcome: token map (no override component; the upstream DateTimeInputComponent renders unchanged)

## Prop mapping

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

## Component variables

The upstream renderer (`a2ui-datetimeinput`, a Lit element) reads these variables; the partial maps
them to Design Factory tokens under `.df-a2ui-theme`. The last two keep their upstream default.

| A2UI variable                            | DF token                                              | Upstream default                                    | Notes                                               |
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

## Shared variables

`--a2ui-spacing-xs` (gap between label, inputs and errors), `--a2ui-spacing-s` (gap between the date
and time inputs), `--a2ui-font-size-s`, `--a2ui-font-size-xs` (error messages), `--a2ui-color-on-background`
(label color), `--a2ui-color-border`, `--a2ui-color-input` and `--a2ui-color-on-input` are already handled by
the shared bridge. `--a2ui-label-font-size` and `--a2ui-text-color-text` are not set by the bridge, so the
label falls back to `--a2ui-font-size-s` and `--a2ui-color-on-background`.

## Known gaps

DF has a legacy datepicker and ng-bootstrap has a timepicker, but there is no single Design Factory date and time component to wrap. The standard A2UI `DateTimeInput` remains on the upstream renderer. DF specific date and time extensions can provide richer behaviour later.

## Override assessment (deferred)

A conversion to `@design-factory/angular/datepicker` was assessed and **deferred**; the component
stays token-mapped on the upstream renderer. Reasons:

- The DF datepicker is **date only** (ng-bootstrap datepicker directives, no time field). A2UI
  `DateTimeInput` supports `enableTime` and the combined date+time and time-only modes, so a
  datepicker-based override would silently drop time support — a lossy conversion.
- That entrypoint is explicitly **experimental and not intended for production use** (see its
  README), it is a compatibility-migration baseline, and it requires an extra Popper peer
  dependency.

Recommendation: keep `DateTimeInput` token-mapped (current state) until a single Design Factory
date-and-time component exists. A faithful override is not possible with the date-only datepicker
without losing `enableTime`.

## Validation

Run `npm run test:a2ui` (covers `df-date-time-input.spec.ts`; the token map itself has no unit test). Manual visual check: date only, time only, and date time modes inside a `.df-a2ui-theme` container.
