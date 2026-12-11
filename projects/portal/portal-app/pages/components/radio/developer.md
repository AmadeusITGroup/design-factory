---
order: 2
---

# Basic Usage

Use `df-radio-group` to render mutually exclusive options. Each option is a `df-radio` inside the group and selection is
owned by the group's `value` model. Note that the value can have any type, comparison is done by reference for objects.

```angular-html
<df-radio-group [(value)]="selectedOption">
  <df-radio value="standard">Standard</df-radio>
  <df-radio value="flex">Flex</df-radio>
  <df-radio value="premium">Premium</df-radio>
</df-radio-group>
```

\
<df-demo-radio-basic-wrapped layout="compact"></df-demo-radio-basic-wrapped>

# Disabled State

Set `[disabled]` on `df-radio-group` to disable all options. The group's disabled state can also be controlled through Angular forms.

Set `[disabled]` on a single `df-radio` to disable only that option.

<df-demo-radio-disabled-wrapped layout="compact"></df-demo-radio-disabled-wrapped>

# Mandatory Field

Apply validation at the group level. With signal forms, bind `[formField]` on `df-radio-group` and declare
`required(...)` on the field schema.

<df-demo-radio-mandatory-wrapped layout="compact"></df-demo-radio-mandatory-wrapped>
<df-md-caption>NB: errors show on <code>touched</code> state by default</df-md-caption>

# Sizes

Set `size` on the group or the containing form-field (`sm`, `md`, `lg`) to apply size consistently to all options.

<df-demo-radio-sizes-wrapped layout="compact"></df-demo-radio-sizes-wrapped>
