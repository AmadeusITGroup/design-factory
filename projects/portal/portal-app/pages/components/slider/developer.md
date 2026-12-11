---
order: 4
---

# Basic Usage

Use `DfSlider` for simple value selection. Its `value` model is a scalar number; use `DfRangeSlider` and a `number[]`
only when the control needs multiple handles.

<df-demo-slider-basic-wrapped layout="compact"></df-demo-slider-basic-wrapped>

# Advanced Options

Both single and range sliders support toggling ticks, tick values, value labels and min/max labels.

<df-demo-slider-custom-features-wrapped layout="compact"></df-demo-slider-custom-features-wrapped>

# Programmatic Control

`value` is a model, so `[(value)]` binds it two ways: writing to your signal moves the handles.

When you update the model yourself, you are responsible for keeping the value within `min` and `max`.

<df-demo-slider-programmatic-wrapped layout="compact"></df-demo-slider-programmatic-wrapped>

# Form Integration

Bind a field with `[formField]`. `DfSlider` takes a scalar value and `DfRangeSlider` takes a `number[]`. With signal
forms, `min` and `max` validators are forwarded to the slider bounds, so you declare them once on the form.

`min` and `max` validators do not accept an array field, so use
`rangeBounds()` on a `DfRangeSlider` field to get the same bounds.

A value outside the bounds is pulled back to the nearest bound, so a field bound to a slider does not stay invalid on
its bounds.

<df-demo-slider-form-integration-wrapped layout="compact"></df-demo-slider-form-integration-wrapped>

# Vertical

Set the `vertical` attribute to render the slider vertically.

<df-demo-slider-vertical-wrapped layout="compact"></df-demo-slider-vertical-wrapped>

# Accessibility

Each slider handle exposes standard ARIA attributes so screen readers can announce what the user is adjusting and the
current value. Three inputs control them, and each is a function called per handle (receiving the sorted handle index,
and for `ariaValueText` the current value):

- **`ariaLabelledBy`** returns the id of an existing element that labels the handle. Prefer this when a visible label
  already exists in the DOM.
- **`ariaLabel`** returns a text label for the handle when no visible label exists, or when each handle needs its own
  distinct label (e.g. "Minimum", "Maximum" in a range).
- **`ariaValueText`** returns a human-readable version of the value. Use this when the raw number isn't self-explanatory
  (currencies, units, formatted dates, enumerations). The numeric `aria-valuenow` is still set for assistive tech that
  relies on it.

Handles are keyboard operable: the arrow keys move the value by `stepSize`, `Home` / `End` jump to the minimum / maximum,
and `PageUp` / `PageDown` move it by 10% of the range (`max - min`) in the same direction as
`ArrowUp` / `ArrowDown`. Set the optional `pageStepSize` input to use a custom `PageUp` / `PageDown` increment instead
of the 10% default.

<df-demo-slider-accessibility-wrapped layout="compact"></df-demo-slider-accessibility-wrapped>

# Direction

RTL mode is inherited automatically from the DOM direction (the computed CSS `direction` of the slider's element), so
wrapping the slider in a `dir="rtl"` container is enough. The `flip` input is an explicit prop that visually reverses
the slider direction on top of that, and works on both horizontal and vertical sliders.

<df-demo-slider-direction-wrapped layout="compact"></df-demo-slider-direction-wrapped>
