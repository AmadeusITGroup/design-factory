---
order: 1
---

# Anatomy

<df-md-img containmode url="/assets/img/components/select/guidelines/anatomy_light.webp" darkurl="/assets/img/components/select/guidelines/anatomy_dark.webp" alt="Select anatomy" widthpx="1144" heightpx="438" widthpct="100"></df-md-img>

- **Placeholder (1)**: It changes once an option is selected..
- **Open/close menu (2)**: Is used to open or close the menu.
- **Menu (3)**: Contains the available options.
- **Option (4)**: Can be selected. Once selected the input is filled with this option.

<df-md-img containmode url="/assets/img/components/select/guidelines/anatomy2_light.webp" darkurl="/assets/img/components/select/guidelines/anatomy2_dark.webp" alt="Select with multiple selection anatomy" widthpx="1144" heightpx="730" widthpct="100"></df-md-img>

- **Tag (1)**: Is a visual cue that multiple options are selected. You may click on the clear trigger to remove the tag/option from your selection.
- **+N / Show less (2)**: Is used when too many options are selected. This helps keeping the select in one line. Click on it to display all the options selected. The styling is different to make the user understand that we can click on it to show more or less tags.
- **Clearance (3)**: Clear the whole select from the selected options.
- **Option (4)**: Checkbox option that can be selected. Once selected the input is filled with this option.

# Main variants: Do/Don’t

## Single select

Choose exactly one value. Use for a country, status or category for example. The selected value replaces the placeholder.

<df-md-img containmode url="/assets/img/components/select/guidelines/config_single_selection_light.webp" darkurl="/assets/img/components/select/guidelines/config_single_selection_dark.webp" alt="Single select" widthpx="728" heightpx="428" widthpct="100"></df-md-img>

## Multiple select

Choose Multiple select when several values are allowed. The filled trigger uses removable tags and can show a +N summary for additional selected values.

<df-md-img containmode url="/assets/img/components/select/guidelines/config_multiple_selection_light.webp" darkurl="/assets/img/components/select/guidelines/config_multiple_selection_dark.webp" alt="Multiple select" widthpx="1632" heightpx="624" widthpct="100"></df-md-img>

# Menu variant

## Single selection with title

Choose Single select on Select, then Single selection with title on its nested .selectMenu. Section titles organise choices and are not themselves selectable options.

<df-md-img containmode url="/assets/img/components/select/guidelines/config_single_selection_with_title_light.webp" darkurl="/assets/img/components/select/guidelines/config_single_selection_with_title_dark.webp" alt="Single selection with title" widthpx="728" heightpx="672" widthpct="100"></df-md-img>

## Multiple selection with title

Choose Multiple select on Select and Multiple selection with title on the nested .selectMenu. Keep section titles distinct from option labels.

<df-md-img containmode url="/assets/img/components/select/guidelines/config_multiple_selection_with_title_light.webp" darkurl="/assets/img/components/select/guidelines/config_multiple_selection_with_title_dark.webp" alt="Multiple selection with title" widthpx="728" heightpx="640" widthpct="100"></df-md-img>

## Multiple selection with grouping

Use Multiple selection with grouping on the nested .selectMenu to show a group and its indented options. Keep group selection and individual selected states consistent.

<df-md-img containmode url="/assets/img/components/select/guidelines/config_multiple_selection_with_grouping_light.webp" darkurl="/assets/img/components/select/guidelines/config_multiple_selection_with_grouping_dark.webp" alt="Multiple selection with grouping" widthpx="728" heightpx="496" widthpct="100"></df-md-img>

## Option icons

Icons are an option-level setting. Use them only when they clarify the option or its hierarchy.

<df-md-img containmode url="/assets/img/components/select/guidelines/config_multiple_selection_with_icon_light.webp" darkurl="/assets/img/components/select/guidelines/config_multiple_selection_with_icon_dark.webp" alt="Multiple selection with option icons" widthpx="728" heightpx="568" widthpct="100"></df-md-img>

# Size variants

## Medium (default)

<df-md-img containmode url="/assets/img/components/select/guidelines/size_medium_light.webp" darkurl="/assets/img/components/select/guidelines/size_medium_dark.webp" alt="Select medium size" widthpx="728" heightpx="428" widthpct="100"></df-md-img>

## Small

<df-md-img containmode url="/assets/img/components/select/guidelines/size_small_light.webp" darkurl="/assets/img/components/select/guidelines/size_small_dark.webp" alt="Select small size" widthpx="728" heightpx="376" widthpct="100"></df-md-img>

## Large

<df-md-img containmode url="/assets/img/components/select/guidelines/size_large_light.webp" darkurl="/assets/img/components/select/guidelines/size_large_dark.webp" alt="Select large size" widthpx="728" heightpx="520" widthpct="100"></df-md-img>

# States

## Default

The field is available. Activating the trigger opens the list; choosing a value updates the selection.

<df-md-img containmode url="/assets/img/components/select/guidelines/state_default_light.webp" darkurl="/assets/img/components/select/guidelines/state_default_dark.webp" alt="Select default state" widthpx="728" heightpx="200" widthpct="100"></df-md-img>

## Error

Keep the field editable. Explain how to resolve the error in the parent Form Field and do not rely on a red outline alone.

<df-md-img containmode url="/assets/img/components/select/guidelines/state_error_light.webp" darkurl="/assets/img/components/select/guidelines/state_error_dark.webp" alt="Select error state" widthpx="728" heightpx="316" widthpct="100"></df-md-img>

## Disabled

The field is unavailable and cannot be opened or changed. Explain any dependency that must be completed first.

<df-md-img containmode url="/assets/img/components/select/guidelines/state_disabled_light.webp" darkurl="/assets/img/components/select/guidelines/state_disabled_dark.webp" alt="Select disabled state" widthpx="728" heightpx="200" widthpct="100"></df-md-img>

## Readonly

Show a value that cannot be changed. Keep it readable and distinguish it from a temporarily unavailable field.

<df-md-img containmode url="/assets/img/components/select/guidelines/state_readonly_light.webp" darkurl="/assets/img/components/select/guidelines/state_readonly_dark.webp" alt="Select readonly state" widthpx="728" heightpx="200" widthpct="100"></df-md-img>

# Parent component

Compose Select inside Form Field so the selection has a persistent label and appropriate help or validation feedback. Match the parent and child sizes.

<df-md-img containmode url="/assets/img/components/select/guidelines/parent_field_light.webp" darkurl="/assets/img/components/select/guidelines/parent_field_dark.webp" alt="Select inside a Form Field" widthpx="728" heightpx="316" widthpct="100"></df-md-img>

**Select** is always used inside a **Form Field**. The **Form Field** provides the surrounding structure: label, help text, error message, and mandatory indicator. **Select** never appears standalone, it relies on the **Form Field** for context, validation feedback, and accessibility wiring. See the **Form Field** documentation for the full composition pattern.

# Content/UX writing guidelines

<df-demo-alert-ux-guidelines />
