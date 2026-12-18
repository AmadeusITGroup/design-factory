---
category: forms
title: CheckBox
description: A2UI CheckBox component mapped to Design Factory checkbox
layout: v2
since: DF v23.0
id: checkbox
support: Override
accessibility: false
specification: /components/checkbox
---

Delegates to the Design Factory `df-checkbox` component from `@design-factory/angular/checkbox`. The Design Factory catalog extends the standard `CheckBox` schema with two optional props that `df-checkbox` supports, `disabled` and `indeterminate`, so they stay backward compatible with the upstream type.

# Example

<df-demo-a2ui-checkbox />

# Prop mapping

| A2UI prop                    | Type                    | DF binding                                                                       | Notes                                                                               |
| ---------------------------- | ----------------------- | -------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| `label`                      | string (required)       | `df-checkbox` projected content                                                  | Rendered as the checkbox's associated label                                         |
| `value`                      | boolean (required)      | `[checked]` + `(checkedChange)`                                                  | Reflects checked state; toggling calls `onUpdate`                                   |
| `disabled`                   | boolean                 | `[disabled]`                                                                     | DF extension; optional, disables the checkbox                                       |
| `indeterminate`              | boolean                 | `[indeterminate]`                                                                | DF extension; optional, renders the tri-state visual                                |
| `@checks`                    | array                   | `required` check → `[required]`; failed checks → `df-error`                      | The checkbox is wrapped in a `df-form-field`; messages show when `isValid` is false |
| `@accessibility.label`       | string or dynamic value | `aria-label` on the native checkbox via `[aria-label]` of `df-checkbox`          | Forwarded through the DF control API: A2UI cannot write to the inner input.         |
| `@accessibility.description` | string or dynamic value | `aria-describedby` on the native checkbox, pointing to a visually hidden element | Forwarded through the DF control API.                                               |
| `weight`                     | number                  | `[style.flex]` on a wrapper `div`                                                | Layout flex weight                                                                  |

`disabled` and `indeterminate` are Design Factory additions to the `CheckBox` schema. Both are optional and accept a literal or a data binding.

# Styling

No `--a2ui-*` variable affects this component: `df-checkbox` applies its own Design Factory styling directly, so the component-level `--a2ui-checkbox-*` variables are not mapped.

# Validation

The checkbox renders inside a `df-form-field`, as the Checkbox guidelines require. A `required` rule in `@checks` shows the mandatory indicator, and the messages of the failed checks are shown through `df-error` while `isValid` is false. Validity itself still comes from the A2UI checks.

# Limitations

- `size` is not mapped
