---
order: 2
---

# Basic Usage

The Form Field component allows to lay out and link a form field control and its associated label, hints, and error messages.  
The most simple case combines the [Input](/components/input) with a label.

<df-demo-form-field-basic-wrapped layout="compact"></df-demo-form-field-basic-wrapped>

# Label

## Recommended Usage

The `df-label` component shows a label for a control and can be used alone or inside of a `df-form-field`.

<df-demo-form-field-label-recommended-wrapped layout="compact"></df-demo-form-field-label-recommended-wrapped>

As long as the control extends the `DfFormFieldControl` (like [Input](/components/input), [Checkbox](/components/checkbox) and more) you do not need to specify IDs, they are automatically generated and mapped.

## Mandatory Indicator

When a field is mandatory, the label will show a visual indicator.

Prefer using [Angular Signal Forms](https://angular.dev/essentials/signal-forms) with the `required` validator on the field, and the label will automatically show the indicator.

<df-demo-form-field-label-required-wrapped layout="compact"></df-demo-form-field-label-required-wrapped>

## Info Tooltip

When the field is a bit complex, prefer keeping a short label and adding an info tooltip or a [Hint](/components/form-field/developer#hints).  
The info tooltip can be set through the `infoTooltip` and `infoAriaLabel` inputs.

<df-demo-form-field-label-tooltip-wrapped layout="compact"></df-demo-form-field-label-tooltip-wrapped>

## Inference

The mandatory indicator and size of the label are inferred automatically from the form-field and associated control, allowing for a short and concise syntax.

<df-demo-form-field-label-inference-wrapped layout="compact"></df-demo-form-field-label-inference-wrapped>

# Errors

Use `df-error` to display a validation message. To share a message across multiple errors, separate the validation codes with spaces in the `on` input, as in `on="minLength maxLength"`.

<df-demo-form-field-errors-recommended-wrapped layout="compact"></df-demo-form-field-errors-recommended-wrapped>

You may fully control when to show the errors through standard control flow.

<df-demo-form-field-errors-full-control-wrapped layout="compact"></df-demo-form-field-errors-full-control-wrapped>

# Hints

Use `df-hint` to display a hint, allowing to provide more information regarding the field and how to fill it.

<df-demo-form-field-hints-wrapped layout="compact"></df-demo-form-field-hints-wrapped>
