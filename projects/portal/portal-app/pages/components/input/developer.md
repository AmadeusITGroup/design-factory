---
order: 2
---

# Basic Usage

Apply `dfInput` to a native textual `<input>`. Native input attributes such as `type`, `placeholder`, `autocomplete`, `readonly`,
and `disabled` remain available.

<df-demo-input-basic-wrapped layout="compact" />

Use `[(value)]` to bind the input value. `dfInput` also supports Angular Signal Forms through `[formField]`, reactive
forms through `[formControl]` or `formControlName`, and template-driven forms through `[(ngModel)]`.

`dfInput` binds to a `string` value. Use `dfNumberInput` instead for an input that should be binded to a `number` value.

# States and Sizes

Use the native `readonly` and `disabled` attributes for non-editable inputs. Set `dfSize` to `sm`, `md`, or `lg`; when
omitted, the input inherits the size of its input group or form field and otherwise defaults to `md`.

<df-demo-input-states-wrapped layout="compact"></df-demo-input-states-wrapped>

# Form field

Combine the input with a label, hints, and validation messages using `df-form-field`. See the
[Form Field developer documentation](/components/form-field/developer) for the recommended composition and validation
examples.

# Input group

Use `df-input-group` to combine one `dfInput` or `dfNumberInput` with icons, actions, or addons.

- Place `df-icon`, `df-input-clear`, or a `dfIconButton` directly beside the input for inline icons and actions such as
  toggling password visibility.
- Use `dfAddonStart` or `dfAddonEnd` for addons outside the input container, and `df-addon-text` for separately bordered
  text prefixes and suffixes.

<df-demo-input-group-wrapped layout="compact"></df-demo-input-group-wrapped>

`df-input-clear` clears the input and returns focus to it. The clear button is only displayed when the input has a value,
and it inherits the disabled, readonly, and size states of the input group.

# Multiline

Use the Multiline control for text that can span several lines. Apply `dfTextArea` to a native `<textarea>`; it supports
the same value binding, form integrations, states, and sizes as `dfInput`.

<df-md-alert type="warning">

Multiline is not supported inside `df-input-group`.

</df-md-alert>

<df-demo-input-multiline-wrapped layout="compact"></df-demo-input-multiline-wrapped>
