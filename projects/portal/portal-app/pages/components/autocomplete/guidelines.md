---
order: 1
---

# Anatomy

Input, menu and options

<df-md-img containmode url="/assets/img/components/autocomplete/guidelines/anatomy_light.webp" darkurl="/assets/img/components/autocomplete/guidelines/anatomy_dark.webp" alt="Autocomplete anatomy" widthpx="990" heightpx="438" widthpct="100"></df-md-img>

- **Search area (1)**: Use for the user to type what he’s searching for.
- **Clearance (3)**: Clear the whole select from the selected options.
- **Menu (3)**: Contains the available options.
- **Option (4)**: Can be selected. The option is showing what letters are written in the search area

# Main variants: Do/Don’t

## Default

<df-md-img containmode url="/assets/img/components/autocomplete/guidelines/default_light.webp" darkurl="/assets/img/components/autocomplete/guidelines/default_dark.webp" alt="Default autocomplete" widthpx="528" heightpx="428" widthpct="100"></df-md-img>

## With select multiple

<df-md-img containmode url="/assets/img/components/autocomplete/guidelines/with_tags_light.webp" darkurl="/assets/img/components/autocomplete/guidelines/with_tags_dark.webp" alt="Autocomplete with select multiple" widthpx="1088" heightpx="424" widthpct="100"></df-md-img>

Selected values appear as **removable tags in the field**.

<df-md-col-2>
<df-md-dos>

- Use **Default** when users search for and choose one suggestion.
- Choose **With select multiple** when users can choose several suggestions.

</df-md-dos>
<df-md-donts>

Use autocomplete when it requires **no typing** and users can **browse a short list, use Select instead**.

</df-md-donts>
</df-md-col-2>

# Possible options

## Hint provided

Use **Hint provided** when users need guidance on what could be the word they’re searching for. As an example,

## Minimum number of characters

Set how many characters users must type before suggestions appear: **0 to 3**:

- Use **0** to show suggestions as soon as the field receives focus, for example with a short, known list.
- Use **1 to 3** to wait until that many characters are typed. For large datasets, **2 or 3** usually gives more relevant results.

## Matching suggestions

Choose **how the query matches an option**. For example, “Par” can match “Paris” at the beginning, or you can allow matches **anywhere in the name** when that better fits how users search.

# Menu variant

## Single selection with title

<df-md-img containmode url="/assets/img/components/autocomplete/guidelines/single_selection_with_title_light.webp" darkurl="/assets/img/components/autocomplete/guidelines/single_selection_with_title_dark.webp" alt="Single selection with title" widthpx="528" heightpx="496" widthpct="100"></df-md-img>

Choose Single select on Select, then Single selection with title on its nested .selectMenu. Section titles organise choices and are not themselves selectable options.

## Option icons

<df-md-img containmode url="/assets/img/components/autocomplete/guidelines/option_icons_light.webp" darkurl="/assets/img/components/autocomplete/guidelines/option_icons_dark.webp" alt="Option icons" widthpx="528" heightpx="496" widthpct="100"></df-md-img>

Icons are an option-level setting. Use them only when they clarify the option or its hierarchy.

## No results

<df-md-img containmode url="/assets/img/components/autocomplete/guidelines/nosuggestion_light.webp" darkurl="/assets/img/components/autocomplete/guidelines/nosuggestion_dark.webp" alt="No results" widthpx="528" heightpx="284" widthpct="100"></df-md-img>

Use **No results** when there are no matching suggestions. Tell users what to try next. Enable **Create new option** only when users can add new values.

# Size variants

## Medium (default)

<df-md-img containmode url="/assets/img/components/autocomplete/guidelines/medium_light.webp" darkurl="/assets/img/components/autocomplete/guidelines/medium_dark.webp" alt="Medium autocomplete" widthpx="528" heightpx="428" widthpct="100"></df-md-img>

## Small

<df-md-img containmode url="/assets/img/components/autocomplete/guidelines/small_light.webp" darkurl="/assets/img/components/autocomplete/guidelines/small_dark.webp" alt="Small autocomplete" widthpx="528" heightpx="376" widthpct="100"></df-md-img>

## Large

<df-md-img containmode url="/assets/img/components/autocomplete/guidelines/large_light.webp" darkurl="/assets/img/components/autocomplete/guidelines/large_dark.webp" alt="Large autocomplete" widthpx="528" heightpx="520" widthpct="100"></df-md-img>

# States

## Empty, filled and focused

<df-md-img containmode url="/assets/img/components/autocomplete/guidelines/emptyfilled_light.webp" darkurl="/assets/img/components/autocomplete/guidelines/emptyfilled_dark.webp" alt="Empty and filled autocomplete" widthpx="992" heightpx="200" widthpct="100"></df-md-img>

Use **Filled?** to show an empty or filled input. Set focus and state on the nested Input. Use **Menu opened?** to show whether the suggestion menu is open.

## Error

<df-md-img containmode url="/assets/img/components/autocomplete/guidelines/error_light.webp" darkurl="/assets/img/components/autocomplete/guidelines/error_dark.webp" alt="Autocomplete error state" widthpx="428" heightpx="316" widthpct="100"></df-md-img>

Use the **Input error state** and explain how to resolve the error in the **parent Form Field**. Do not rely on a red outline alone.

## Disabled and read-only

<df-md-img containmode url="/assets/img/components/autocomplete/guidelines/disabledreadonly_light.webp" darkurl="/assets/img/components/autocomplete/guidelines/disabledreadonly_dark.webp" alt="Disabled and read-only autocomplete" widthpx="992" heightpx="200" widthpct="100"></df-md-img>

Use **Disabled** when the field is unavailable. Use **Readonly** to show a value that cannot be changed. Keep the value readable and the suggestion menu closed in both states.

# Parent component

## Form Field

<df-md-img containmode url="/assets/img/components/autocomplete/guidelines/form_field_light.webp" darkurl="/assets/img/components/autocomplete/guidelines/form_field_dark.webp" alt="Autocomplete inside a Form Field" widthpx="428" heightpx="492" widthpct="100"></df-md-img>

**Autocomplete** is always used inside a **Form Field**. The **Form Field** provides the surrounding structure: label, help text, error message, and mandatory indicator. **Autocomplete** never appears standalone, it relies on the **Form Field** for context, validation feedback, and accessibility wiring. See the **Form Field** documentation for the full composition pattern.

# Content/UX writing guidelines

<df-demo-alert-ux-guidelines />
