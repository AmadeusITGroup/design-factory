---
order: 2
---

# Basic Usage

Use two-way `[(value)]` binding when the application owns the selected rating. The default maximum is five stars.

Add `resettable` when selecting the current value again should clear the rating. A cleared rating emits `null`, which
also represents an empty value in forms.

<df-demo-rating-basic-wrapped layout="compact"></df-demo-rating-basic-wrapped>

# Display Options

The star icons are fixed and cannot be replaced or customized with a template.

Fractional values partially fill the next star by the corresponding percentage. User interactions still select whole
stars.

You can configure:

- `showValue` — Displays the committed numeric value before the stars.
- `max` — Controls the number of stars.
- `size` — Sets the control size to `sm`, `md` or `lg`.

## Displayed Value

The numeric value is hidden by default. Add `showValue` to display the committed value before the stars. The displayed
value does not change while the user previews another value by hovering.

Use a read-only rating to display calculated fractional values. The fractional star is filled according to its
percentage.

<df-demo-rating-displayed-value-wrapped layout="compact"></df-demo-rating-displayed-value-wrapped>

## Sizes

<df-demo-rating-sizes-wrapped layout="compact"></df-demo-rating-sizes-wrapped>

# Compact View

The rating component always renders the full set of stars. If you need to display a compact, read-only rating summary,
compose the numeric value with a decorative star icon using DF label typography. This is a presentational pattern and
should not use `<df-rating>`. Provide the complete rating through an accessible label.

<df-demo-rating-compact-wrapped layout="compact"></df-demo-rating-compact-wrapped>

# Forms Integration

`<df-rating>` implements the Signal Forms `FormValueControl<number | null>` contract. Bind a field with `[formField]`
to synchronize its value, disabled state and touched state. Use `null` as the empty form value.

<df-demo-rating-signal-forms-wrapped layout="compact"></df-demo-rating-signal-forms-wrapped>
<df-md-caption>NB: errors show on <code>touched</code> state by default</df-md-caption>
