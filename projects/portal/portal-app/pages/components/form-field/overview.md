---
order: 0
---

# General usage

<df-md-img containmode url="assets/img/components/form-field/overview/general_usage_light.webp" darkurl="assets/img/components/form-field/overview/general_usage_dark.webp" alt="Form field general usage" widthpx="1408" heightpx="404" widthpct="100"></df-md-img>

Use the Form Field component whenever you need to collect user input. It wraps different input types (**text input**, **select**, **checkbox**, **radio button**, **multiline**) with a consistent **label**, optional **help text**, and **error feedback**.

The Form Field adapts to two orientations (**vertical** and **horizontal**) and three sizes (**small**, **medium**, **large**), making it flexible for dense data-entry layouts as well as spacious single-column forms.

The Form Field is a composition component: it assembles sub-components (**Input**, **Select**, **Checkbox**, **Radio Button**, **Multiline**) with shared elements (**Label**, **Error**, **Help text**, **Mandatory indicator**). Each sub-component has its own dedicated documentation for detailed usage.

<df-md-col-2>
<df-md-dos>

- Pair the field with a **visible label**; it is the primary affordance for understanding what to enter.
- You can visually hide the label for search fields or other self-evident inputs, but always provide it **programmatically**.
- Use **help text** to provide formatting hints or constraints before the user interacts.
- Use the **vertical orientation** as the default, it is easier to scan in forms.
- Choose a size consistent with surrounding UI density (**medium** is the default).

</df-md-dos>
<df-md-donts>

- Don't rely on **placeholder text** as a substitute for a **label**, placeholders disappear on input and are not consistently announced by screen readers.
- Don't use vague or redundant **error messages**, if help text already describes the constraint, ensure the error message adds actionable guidance beyond what the help text provides.
- Don't mix **sizes** within the same form section.
- Don't use **horizontal orientation** in narrow or mobile layouts.

</df-md-donts>
</df-md-col-2>

# Sub-atoms of the Form field:

<df-md-alert type="info" title="Sub-component documentation">Each sub-component listed below has its own dedicated documentation page. Refer to it for detailed variants, states, and usage guidelines specific to that field type.</df-md-alert>

The Form Field is a composition component that orchestrates several sub-components:

- **Input**: the default text input field, supporting configurations like Default, Filled, Password, Badges, Addon, and Dropdown.
- **Select**: a dropdown selection field with single or multiple selection.
- **Checkbox / Checkbox Group**: for binary or multi-option selection with optional indentation and grouping.
- **Radio Button / Radio Button Group**: for exclusive single-choice selection.

Shared elements (**Label**, **Error**, **Help text**, **Addon**, **Mandatory indicator**) are reusable across all field types.

<div class="row row-cols-1 row-cols-sm-2 g-6 mb-6">
<df-md-card link="/components/input"></df-md-card>
<df-md-card link="/components/select"></df-md-card>
<df-md-card link="/components/checkbox"></df-md-card>
<df-md-card link="/components/radio"></df-md-card>
</div>

# Related components and patterns: when to use which?

## Patterns

The Form Field is an effective building block for filtering and sorting interfaces because it provides structured, **labeled input controls** that guide users through data entry and refinement.

<div class="row row-cols-1 row-cols-sm-2 row-cols-xxl-3 g-6 mb-6">
<df-md-card link="/patterns/form-pattern"></df-md-card>
</div>
