---
order: 0
---

# General usage

<df-md-img containmode url="/assets/img/components/radio/overview/general_usage_light.webp" darkurl="/assets/img/components/radio/overview/general_usage_dark.webp" alt="Radio button general usage" widthpx="760" heightpx="400" widthpct="100"></df-md-img>

Use the **Radio Button** when users need to select one option from a visible list of choices. It works well inside forms and replaces a text input when the field requires single-selection input.

**Radio Button** supports two selection states:

- **Unselected** (no option selected)
- **Selected** (option is selected, shows a filled dot)

The **Radio Button Group** wraps multiple radio buttons into a single, manageable unit. It supports two configurations:

- **Basic** (a flat list of options)
- **With indentation** (a hierarchical structure with grouped options)

<df-md-col-2>
<df-md-dos>

- Use **Radio Button** when users can select only one option from a list.
- Keep labels explicit and parallel so options are easy to compare at a glance.
- Use the **Radio Button Group** component for proper semantic structure.

</df-md-dos>
<df-md-donts>

- Don't use **Radio Button** when users can select multiple options, use **Checkbox** instead.
- Don't use standalone **Radio Button** outside of a **Form Field**, it relies on the parent for label, error, and accessibility wiring.
- Don't use ambiguous option labels that overlap in meaning.

</df-md-donts>
</df-md-col-2>

# Related components and patterns: when to use which?

## Components

Radio Button is a sub-component of the Form Field component. It replaces Input when the field requires single-selection input from a set of mutually exclusive options. When placed inside a Form Field, the parent provides the label, help text, error message, and mandatory indicator. Radio Button handles only the selection control and its associated label text. For other entry types, see the sibling sub-components: Input, Select, and Checkbox.

<div class="row row-cols-1 row-cols-sm-2 row-cols-xxl-3 g-6 mb-6">
<df-md-card link="/components/input"></df-md-card>
<df-md-card link="/components/select"></df-md-card>
<df-md-card link="/components/checkbox"></df-md-card>
<div>

</div>
</div>

## Patterns

Radio Button is commonly used within Form patterns for settings pages, survey questions, payment method selection, and any scenario where the user must commit to a single choice from a defined set. The Radio Button Group provides the proper structure and accessibility semantics for these use cases.

<div class="row row-cols-1 row-cols-sm-2 row-cols-xxl-3 g-6 mb-6">
<df-md-card link="/patterns/form-pattern"></df-md-card>
<div>

</div>
</div>
