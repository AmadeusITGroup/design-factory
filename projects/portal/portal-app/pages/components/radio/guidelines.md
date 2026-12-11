---
order: 1
---

# Anatomy

<df-md-alert type="info" title="The Form Field is a composed component that includes other sub-components.">

The input area is a configurable slot that can hold any of the sub-components like Input, Select, Checkbox, Radio Button, or Multiline. Each sub-component is documented separately with its own variants, states, and guidelines.

</df-md-alert>

<df-md-img containmode url="/assets/img/components/radio/guidelines/anatomy_light.webp" darkurl="/assets/img/components/radio/guidelines/anatomy_dark.webp" alt="Radio button anatomy" widthpx="476" heightpx="384" widthpct="100"></df-md-img>

**Radio circle (1)** is the circular selection indicator. It displays one of two visual states: empty (unselected, a circle outline) or filled (selected, a circle with a solid inner dot). The circle has a visible border in default state and a filled centre when selected.

**Label (2)** is the text displayed next to the radio circle. It describes the option the user is selecting. The label is always visible and clickable, tapping or clicking the label selects the corresponding radio button and deselects any other option in the group.

# Main variants: Do/Don't

The **Radio Button** component supports two visual selection configurations.

## Unselected

<df-md-img containmode url="/assets/img/components/radio/guidelines/config_unselected_light.webp" darkurl="/assets/img/components/radio/guidelines/config_unselected_dark.webp" alt="Radio button unselected variant" widthpx="254" heightpx="176" widthpct="100"></df-md-img>

## Selected

<df-md-img containmode url="/assets/img/components/radio/guidelines/config_selected_light.webp" darkurl="/assets/img/components/radio/guidelines/config_selected_dark.webp" alt="Radio button selected variant" widthpx="254" heightpx="176" widthpct="100"></df-md-img>

<df-md-col-2>
<df-md-dos>

- Keep one option selected when the field is **mandatory**.
- Use vertical stacking for sentence-length labels.
- Keep spacing and alignment consistent within each group.

</df-md-dos>
<df-md-donts>

- Do not use **Radio Button** to trigger immediate actions.
- Do not combine **Radio Button** and **Checkbox** semantics for one question.
- Do not leave all options unselected when a response is required.

</df-md-donts>
</df-md-col-2>

# Radio Button Group

A **Radio Button Group** wraps multiple **Radio Button** items into a single mutually exclusive control.

<df-md-img containmode url="/assets/img/components/radio/guidelines/config_group_proposer_light.webp" darkurl="/assets/img/components/radio/guidelines/config_group_proposer_dark.webp" alt="Radio Button Group" widthpx="428" heightpx="400" widthpct="100"></df-md-img>

## How it works

The group manages collective selection state. Selecting one option automatically deselects the previously selected option. This enforces a **single-choice** constraint without extra consumer logic.

## Error state

When validation fails, for example when no option is selected in a required group, all radio circles in the group switch to **error** visuals and the parent **Form Field** displays an error message.

## Usage guidelines

- Use a **Radio Button Group** for 2 to 7 visible options.
- Use a **Select** dropdown when the list is longer than 7 options.
- Preselect a sensible default when one exists.
- Wrap the group in [Form Field](/components/form-field/overview) to provide question label and validation messaging.

# Size variants

## Small

<df-md-img containmode url="/assets/img/components/radio/guidelines/size_small_light.webp" darkurl="/assets/img/components/radio/guidelines/size_small_dark.webp" alt="Radio button small size" widthpx="240" heightpx="176" widthpct="100"></df-md-img>

## Medium (default)

<df-md-img containmode url="/assets/img/components/radio/guidelines/size_medium_light.webp" darkurl="/assets/img/components/radio/guidelines/size_medium_dark.webp" alt="Radio button medium size" widthpx="254" heightpx="176" widthpct="100"></df-md-img>

## Large

<df-md-img containmode url="/assets/img/components/radio/guidelines/size_large_light.webp" darkurl="/assets/img/components/radio/guidelines/size_large_dark.webp" alt="Radio button large size" widthpx="268" heightpx="182" widthpct="100"></df-md-img>

<df-md-col-2>
<df-md-dos>

- Match **Radio Button** size with surrounding input size in the same form row.
- Use **medium** size by default for most desktop and responsive forms.
- Use **large** size only where touch priority or extra readability is required.

</df-md-dos>
<df-md-donts>

- Do not mix multiple **Radio Button** sizes in one group.
- Do not use **small** size for primary mobile workflows that need bigger touch targets.
- Do not scale radio controls with custom CSS overrides that break tokenized sizing.

</df-md-donts>
</df-md-col-2>

# States

The **Radio Button** component includes **default**, **focused**, **error**, and **disabled** states to communicate interaction and validation.

## Default

The resting interactive state. The radio circle has a neutral border and the label is fully readable.

<df-md-img containmode url="/assets/img/components/radio/guidelines/state_default_light.webp" darkurl="/assets/img/components/radio/guidelines/state_default_dark.webp" alt="Radio button default state" widthpx="254" heightpx="176" widthpct="100"></df-md-img>

## Error

Validation failure state. The radio circle border turns red and the parent **Form Field** shows an error message.

<df-md-img containmode url="/assets/img/components/radio/guidelines/state_error_light.webp" darkurl="/assets/img/components/radio/guidelines/state_error_dark.webp" alt="Radio button error state" widthpx="254" heightpx="176" widthpct="100"></df-md-img>

## Disabled

Non-interactive state. Users cannot focus, click, or select the option.

<df-md-img containmode url="/assets/img/components/radio/guidelines/state_disabled_light.webp" darkurl="/assets/img/components/radio/guidelines/state_disabled_dark.webp" alt="Radio button disabled state" widthpx="254" heightpx="176" widthpct="100"></df-md-img>

## Focused

Keyboard focus state. A visible focus ring indicates which option is currently active for keyboard interaction.

<df-md-img containmode url="/assets/img/components/radio/guidelines/state_focused_light.webp" darkurl="/assets/img/components/radio/guidelines/state_focused_dark.webp" alt="Radio button focused state" widthpx="254" heightpx="176" widthpct="100"></df-md-img>

# Parent component

**Radio Button** is a sub-component inside **Form Field**.

- **Form Field** provides the field question label and mandatory indicator.
- **Form Field** provides help text and error messaging.
- **Radio Button** provides only option selection controls with labels.

Sibling sub-components in **Form Field** include **Input**, **Select**, **Checkbox**, and **Multiline**.

# Content/UX writing guidelines

- Write concise labels that are **mutually exclusive** and self-explanatory.
- Use a group label that clearly states the question category, for example Payment method.
- Preselect a default only when it is truly the safest or most common option.
- Keep option count short to avoid vertical overload and scanning fatigue.

<df-demo-alert-ux-guidelines />
