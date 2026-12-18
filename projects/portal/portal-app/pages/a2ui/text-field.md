---
category: forms
title: TextField
description: A2UI TextField component mapped to Design Factory form controls
layout: v2
since: DF v23.0
id: input
support: Override
accessibility: false
specification: /components/input
---

Renders as `df-form-field` containing an `input[dfInput]` from `@design-factory/angular/form-field` and `@design-factory/angular/input`.

# Example

<df-demo-a2ui-text-field />

# Prop mapping

| A2UI prop                    | Type                                           | DF binding                          | Notes                                                                                                     |
| ---------------------------- | ---------------------------------------------- | ----------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `label`                      | string (required)                              | `df-label` content                  | Rendered as the form-field label                                                                          |
| `value`                      | string (required)                              | `[value]` + `(input)`               | Pass an empty string for an initially empty field; user input calls `onUpdate`                            |
| `placeholder`                | string or dynamic value (optional)             | `[placeholder]` on `input`          | Shown while the field is empty                                                                            |
| `helpText`                   | string or dynamic value (optional)             | `df-hint`                           | DF extension; supporting text under the field, linked through `aria-describedby`                          |
| `variant`                    | `"shortText" \| "obscured" \| "number" \| ...` | `[type]`                            | See variant table below                                                                                   |
| `@checks`                    | array (optional)                               | `[required]` for a `required` check | Evaluated by A2UI into `isValid` and `validationErrors`; a `required` check shows the mandatory indicator |
| `isValid`                    | boolean                                        | `df-input-invalid` class            | `false` marks the input invalid                                                                           |
| `validationErrors`           | string[]                                       | `df-error` messages                 | Each message is rendered through `df-error`                                                               |
| `@accessibility.label`       | string or dynamic value                        | `aria-label` on `input`             | Applied through `a2uiAccessibilityTarget`.                                                                |
| `@accessibility.description` | string or dynamic value                        | `aria-description` on `input`       | Applied through `a2uiAccessibilityTarget`.                                                                |
| `weight`                     | number                                         | `[style.flex]` on `df-form-field`   | Layout flex weight                                                                                        |

# Variant mapping

| A2UI variant | DF control                                           |
| ------------ | ---------------------------------------------------- |
| `shortText`  | `text`                                               |
| `obscured`   | `password` (with a show/hide password toggle button) |
| `number`     | `number`                                             |
| `longText`   | `textarea[dfTextArea]`                               |

# Styling

No `--a2ui-*` variable affects this component: `df-form-field` and `dfInput` apply Design Factory tokens directly, so the upstream `--a2ui-textfield-*` variables are not mapped. The only one set, `--a2ui-textfield-label-font-weight` (`--df-typo-weight-regular`), is read by the upstream `TextField` renderer only, so it matters when a surface uses that renderer without the Design Factory override.

# Limitations

- `disabled` and `readonly` are not A2UI TextField props and are not mapped
- `validationRegexp` was removed in A2UI 1.0; use an `@checks` rule with the `regex` function
