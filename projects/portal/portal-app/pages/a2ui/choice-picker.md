---
category: forms
title: ChoicePicker
description: A2UI ChoicePicker component mapped to Design Factory radio and checkbox
layout: v2
since: DF v23.0
id: radio
support: Override
accessibility: false
specification: /components/radio
---

Delegates to `df-radio-group` / `df-radio` for single selection and to `df-checkbox-group` / `df-checkbox` for multiple selection, always inside a `df-form-field` with a `df-label`. Above 7 options it renders a `df-select` or `df-multi-select` instead. The Design Factory catalog extends the standard `ChoicePicker` schema with an optional group `disabled` and a per-option `disabled`.

# Example

<df-demo-a2ui-choice-picker />

# Prop mapping

| A2UI prop                    | Type                                                            | DF binding                                                               | Notes                                                                                                                                                                    |
| ---------------------------- | --------------------------------------------------------------- | ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `variant`                    | `"mutuallyExclusive" \| "multipleSelection"`                    | component selection                                                      | `mutuallyExclusive` → `df-radio-group`, `multipleSelection` → `df-checkbox-group`                                                                                        |
| `displayStyle`               | `"checkbox" \| "chips"`                                         | rendering style                                                          | `checkbox` → DF radio/checkbox group (a select above 7 options), `chips` → group of outline `btn` buttons with `aria-pressed` (primary when selected, neutral otherwise) |
| `label`                      | string                                                          | `df-label` in a `df-form-field`                                          | Names the group (`aria-labelledby`); chips use a plain label                                                                                                             |
| `options`                    | `Array<{ label: string, value: string, disabled? }>` (required) | option items                                                             | Rendered as `df-radio`, `df-checkbox`, or chip buttons; `disabled` disables one                                                                                          |
| `value`                      | `string[]` (required)                                           | `[value]`/`[checked]` + change                                           | Always a string array; selecting calls `onUpdate` with the updated array                                                                                                 |
| `filterable`                 | boolean                                                         | `dfInput` above the form field                                           | Hides the options whose label does not contain the typed text (case-insensitive)                                                                                         |
| `disabled`                   | boolean                                                         | `[disabled]` on the group, select or chips                               | DF extension; optional, disables the whole group                                                                                                                         |
| `@checks`                    | array                                                           | `required` check → `required` on the control; failed checks → `df-error` | Validity still comes from the A2UI checks                                                                                                                                |
| `@accessibility.label`       | string or dynamic value                                         | `aria-label` on the group or `[aria-label]` of `df-select`               | Replaces the `df-label` name                                                                                                                                             |
| `@accessibility.description` | string or dynamic value                                         | `aria-description` on the group or `aria-describedby` of `df-select`     | Applied through `a2uiAccessibilityTarget` or the DF API.                                                                                                                 |
| `weight`                     | number                                                          | `[style.flex]` on a wrapper `div`                                        | Layout flex weight                                                                                                                                                       |

The group `disabled` prop and the per-option `disabled` field are Design Factory additions to the `ChoicePicker` schema. Both are optional and accept a literal or a data binding.

# Styling

No `--a2ui-*` variable affects this component: the DF radio and checkbox components style themselves and the chip buttons use Design Factory button classes, so the component-level `--a2ui-choicepicker-*` variables are not mapped.
