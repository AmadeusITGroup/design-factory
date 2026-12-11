---
order: 1
---

# Anatomy

<df-md-alert type="info" title="The Rating component is used inside a Form Field">

The Form Field provides the surrounding structure:  
The input area slot holds the Rating sub-component. The Rating is documented separately with its own variants and states. Label, help text, and error messaging are provided by the parent Form Field.

</df-md-alert>

<df-md-img containmode url="/assets/img/components/rating/guidelines/anatomy_light.webp" darkurl="/assets/img/components/rating/guidelines/anatomy_dark.webp" alt="Rating anatomy" widthpx="416" heightpx="564" widthpct="100"></df-md-img>

**Stars (1)** are the five star icons arranged horizontally. Each star can be either filled (indicating a selected rating point) or empty (outlined). Stars fill sequentially from left to right based on the current rating value. The filled stars use the primary action color, while empty stars use a neutral border color.

**Numeric label (2)** is the optional text displayed to the left of the stars. It shows the current numeric rating value (e.g. "3") as a number. The label can be toggled on or off via the Label boolean property. When shown, it provides an explicit numeric readout alongside the visual star representation.

# Main variants: Do/Don't

The Rating component supports the following configurations:

## Empty (0)

No rating has been given. All five stars are displayed as empty outlines. This is the **default initial state**.

<df-md-img containmode url="/assets/img/components/rating/guidelines/empty_light.webp" darkurl="/assets/img/components/rating/guidelines/empty_dark.webp" alt="Empty Rating" widthpx="360" heightpx="176" widthpct="100"></df-md-img>

## Partial rating (1-4)

The user has selected some but not all stars. The **filled stars indicate the current score** while the remaining stars stay empty. Common values are 1/5, 2/5, 3/5, or 4/5.

<df-md-img containmode url="/assets/img/components/rating/guidelines/partial_light.webp" darkurl="/assets/img/components/rating/guidelines/partial_dark.webp" alt="Partial Rating" widthpx="360" heightpx="176" widthpct="100"></df-md-img>

## Full (5)

The user has given the maximum score. All five stars are filled with the primary action color, clearly communicating a **top-level evaluation**.

<df-md-img containmode url="/assets/img/components/rating/guidelines/full_light.webp" darkurl="/assets/img/components/rating/guidelines/full_dark.webp" alt="Full Rating" widthpx="360" heightpx="176" widthpct="100"></df-md-img>

## Numeric label

The Rating component includes an **optional numeric label** that displays the current rating value (e.g. "3") to the left of the stars. The label is enabled by default for **clarity and accessibility**, but it can be turned off when the star visual alone is sufficient, for example in compact card layouts or inline review summaries.

<df-md-img containmode url="/assets/img/components/rating/guidelines/numeric_label_light.webp" darkurl="/assets/img/components/rating/guidelines/numeric_label_dark.webp" alt="Rating with numeric label" widthpx="648" heightpx="176" widthpct="100"></df-md-img>

<df-md-col-2>
<df-md-dos>

- Use **0 as the initial state** so users make a deliberate choice rather than seeing a pre-filled rating.
- Show the **numeric label** in forms and data tables where the **exact value matters** for sorting or filtering.
- Use the full 0–5 scale consistently, don't restrict to a subset of values.

</df-md-dos>
<df-md-donts>

- **Don't pre-fill** a rating value to bias the user, always start at 0.
- Don't hide the numeric label when the rating drives a data-critical workflow (e.g. filters, averages).
- **Don't use** Rating to represent a **progress indicator or completion percentage**, use a Progress Bar instead.

</df-md-donts>
</df-md-col-2>

# Readonly vs. Interactive

The Rating component **operates in two modes** depending on the State variant: **interactive** (Default, Hovered, Error, Disabled) and **Readonly**. The mode determines whether the user can change the rating value.

<df-md-img containmode url="/assets/img/components/rating/guidelines/readonly_light.webp" darkurl="/assets/img/components/rating/guidelines/readonly_dark.webp" alt="Readonly and interactive Rating" widthpx="656" heightpx="176" widthpct="100"></df-md-img>

## Interactive mode

In the **Default** state, all five stars are **clickable**. The user taps or **clicks a star to set the rating** to that value. **Stars fill** from the beginning to the end of the component **up to the clicked position**. **When hovering** over a star (Hovered state), a visual **preview highlights the prospective selection**. The component delegates its label, required indicator, and error message to the parent **Form Field**.

## Readonly mode

In the Readonly state, the stars reflect a **previously submitted value** but cannot be changed. The user cannot click, hover, or focus the stars. Use this to display ratings that are **informational only**, for example, showing a past review the user has already submitted.

<df-md-alert type="info" title="Previous compact view">

Compact view is still possible to recreate but has to be done as a pattern. More detail can be seen in the Development tab of this component.

</df-md-alert>

## Error state

When validation fails, for example, a required Rating is left at 0 on form submission, the stars switch to the error state.  
The **star outlines turn to Danger color** to draw attention, and the parent **Form Field displays an error message**. The Rating **remains interactive** so the user can correct the issue immediately.

## Usage guidelines

- Use the **Default** state for any form where the user needs to **submit a new rating**.
- Use the **Readonly** state to display existing **ratings** that the user **cannot change** (e.g. past reviews).
- Use the **Disabled** state when the rating field is **temporarily unavailable** due to a condition or dependency.
- Always **wrap the Rating inside a Form Field** to provide a visible label and error messaging.

# Size variants

## Medium

<df-md-img containmode url="/assets/img/components/rating/guidelines/medium_light.webp" darkurl="/assets/img/components/rating/guidelines/medium_dark.webp" alt="Medium Rating" widthpx="360" heightpx="176" widthpct="100"></df-md-img>

## Small

<df-md-img containmode url="/assets/img/components/rating/guidelines/small_light.webp" darkurl="/assets/img/components/rating/guidelines/small_dark.webp" alt="Small Rating" widthpx="336" heightpx="170" widthpct="100"></df-md-img>

## Large

<df-md-img containmode url="/assets/img/components/rating/guidelines/large_light.webp" darkurl="/assets/img/components/rating/guidelines/large_dark.webp" alt="Large Rating" widthpx="384" heightpx="182" widthpct="100"></df-md-img>

<df-md-col-2>
<df-md-dos>

- Use **Medium** as the **standard size** for most form layouts.
- Use **Small** in **dense** data-entry contexts (tables, sidebars, compact review lists).
- Use **Large** for **prominent standalone** ratings or touch-friendly mobile interfaces.
- Use the size that pairs with the **matching Form Field** size for visual consistency.

</df-md-dos>
<df-md-donts>

- **Don't mix Rating sizes** within the same form, all ratings in a section should use the same size.
- Don't use Large in dense layouts, it wastes vertical space and breaks visual rhythm.

</df-md-donts>
</df-md-col-2>

# States

## Default

The resting state of the Rating, ready for user interaction. **Stars have Primary color outlines** and the numeric label (if visible) is fully readable. The **user can click** or tap any star to set the rating. This is the **initial state** for every Rating on page load.

<df-md-img containmode url="/assets/img/components/rating/guidelines/default_light.webp" darkurl="/assets/img/components/rating/guidelines/default_dark.webp" alt="Default Rating" widthpx="360" heightpx="176" widthpct="100"></df-md-img>

## Error

Activated when **validation fails**, for example, when a required Rating is left at 0 on form submission. The star outlines **turn to Danger color** to draw attention, and the parent Form Field displays an error message. The **Rating remains interactive** so the user can correct the issue immediately.

<df-md-img containmode url="/assets/img/components/rating/guidelines/error_light.webp" darkurl="/assets/img/components/rating/guidelines/error_dark.webp" alt="Error Rating" widthpx="360" heightpx="176" widthpct="100"></df-md-img>

## Disabled

The Rating is **non-interactive** and visually dimmed. The user cannot focus, click, or change the value. Used when the rating field is **temporarily unavailable** due to a condition, permission, or dependency on another field. Both empty and rated states can be disabled.

<df-md-img containmode url="/assets/img/components/rating/guidelines/disabled_light.webp" darkurl="/assets/img/components/rating/guidelines/disabled_dark.webp" alt="Disabled Rating" widthpx="360" heightpx="176" widthpct="100"></df-md-img>

## Hovered

A visual preview state that appears when the user **hovers over a star**. Stars up to the hovered position fill with a highlight color, giving the user a **preview of what the rating would look like** before clicking. This state exists only in interactive mode.

<df-md-img containmode url="/assets/img/components/rating/guidelines/hovered_light.webp" darkurl="/assets/img/components/rating/guidelines/hovered_dark.webp" alt="Hovered Rating" widthpx="360" heightpx="176" widthpct="100"></df-md-img>

# Parent element

Rating is designed to **live inside a Form Field container**. It handles only the star selection control and its numeric label, the surrounding context like help text and validation is provided by the parent.

## Form Field

**Rating** is always used inside a **Form Field**. The **Form Field** provides the surrounding structure: label, help text, error message, and mandatory indicator. **Rating** never appears standalone, it relies on the **Form Field** for context, validation feedback, and accessibility wiring. See the [Form Field documentation](/components/form-field) for the full composition pattern.

## Related elements

Other elements that can be used inside a Form Field: **Input**, **Select**, **Checkbox**, **Radio Button**, and **Multiline**. Each has its own dedicated documentation.

## Shared elements

**Label**, **Error**, **Help text**, and **Mandatory indicator** are shared elements documented in the **Form Field** documentation.

# Content/UX writing guidelines

**Rating label:** This label should not be edited as the possible values depend on the variant used and shows, in a numeric way, the number of stars selected.

**Form field label:** The parent **Form Field** label should describe the rating category. Keep it short and descriptive (e.g. "Rate this product", "Your satisfaction").

**Help text:** When the rating scale is not self-evident, use the Form Field help text to explain (e.g. "1 = Poor, 5 = Excellent").

**Readonly context:** When displaying a read-only rating, pair it with a label that clarifies the source (e.g. "Your previous rating").

<df-demo-alert-ux-guidelines />
