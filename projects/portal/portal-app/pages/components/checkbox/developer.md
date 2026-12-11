---
order: 2
---

# Basic Usage

Bind `[(checked)]` when the checkbox state is owned by a signal.

```angular-html
<df-checkbox [(checked)]="accepted">Accept terms</df-checkbox>
```

<df-demo-checkbox-basic />

# Mandatory

Use a Signal Forms validator when a user must select a checkbox. Bind the field with `[formField]`, add the `required`
validator, and project `df-error` into the form field.

<df-demo-checkbox-mandatory-wrapped layout="compact"></df-demo-checkbox-mandatory-wrapped>
<df-md-caption>NB: errors show on <code>touched</code> state by default</df-md-caption>

# Groups

Use `<df-checkbox-group>` inside `<df-form-field>` with a sibling `<df-label>` to name the group. The group provides
`role="group"` semantics while the application continues to own each checkbox value.

## Simple group

For a flat set of related choices, project the checkboxes directly into the group, it will apply the proper spacing and appropriate accessiblity semantics to the checkboxes.

<df-demo-checkbox-group-simple-wrapped layout="compact"></df-demo-checkbox-group-simple-wrapped>

## Select-all checkbox

For a nested checkbox group use `<df-checkbox-group-parent>` inside the group, it will derive the state from the children and also can be used in a select-all manner.
Use shipped `atLeastOneChecked` validator for validation and error handling.

<df-demo-checkbox-group-select-all-wrapped layout="compact"></df-demo-checkbox-group-select-all-wrapped>

# Disabled

Disable an entire checkbox group by setting `disabled` on `<df-checkbox-group>`; the state cascades to all projected
`df-checkbox` controls. `<df-checkbox>` itself has the `disabled` input that can be used to disable one checkbox.

<df-demo-checkbox-disabled-wrapped layout="compact"></df-demo-checkbox-disabled-wrapped>
