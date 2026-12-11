---
order: 0
---

# General usage

<df-md-img containmode url="/assets/img/components/select/overview/general_usage_light.webp" darkurl="/assets/img/components/select/overview/general_usage_dark.webp" alt="Select general usage" widthpx="1444" heightpx="832" widthpct="100"></df-md-img>

Use **Select** when users need to choose one or more values from a predefined list. It works well inside forms when a visible list would take too much space, and replaces free-text entry when only known values are valid.

**Select** supports two configurations:

- **Single select** (choose one value; the selected value appears in the trigger)
- **Multiple select** (choose several values; selections appear as removable tags, with a +N summary for additional values)

The **Select** combines an **Input** trigger with a selection menu. Place it inside a **Form Field** for the visible label, required indicator, help text and validation feedback. The menu can use a flat list, section titles or grouped options.

<df-md-col-2>
<df-md-dos>

- Use **Single select** when users can choose only one value.
- Use **Multiple select** when users can choose several values.
- Provide a visible label through **Form Field** and keep option labels clear.
- Use Select for a set of **known values.**
- Order options **predictably**.
- Only add custom icons when **needed for an edge case.**

</df-md-dos>
<df-md-donts>

- Don’t use **Select** for commands or navigation; use **Dropdown** instead.
- Don’t rely on a **placeholder** as the only field label.
- Don’t use an unsearchable **Select** for a very long list; consider **Autocomplete**.
- Do not force a long, unstructured list when a searchable selection is more appropriate, **use autocomplete with Select option instead**.

</df-md-donts>
</df-md-col-2>

# Related components and patterns: when to use which?

<div class="row row-cols-1 row-cols-sm-2 row-cols-xxl-3 g-6 mb-6">
<df-md-card title="Input" link="/components/input">Single-line text entry field for the Form field. Supports multiple configurations, states, sizes, and optional icons.</df-md-card>
<df-md-card title="Checkbox and checkbox group" link="/components/checkbox">Allows users to select one or more items from a set</df-md-card>
<df-md-card title="Radio button and radio button group" link="/components/radio">A set of checkable buttons, where no more than one of the buttons can be checked at a time</df-md-card>
<df-md-card title="Rating" link="/components/rating">Allows users to evaluate a service or product by rating it</df-md-card>
<df-md-card title="Form field" link="/components/form-field">A unified, accessible component for capturing user input with labels, help text, and validation feedback.</df-md-card>
<df-md-card title="Autocomplete" link="/components/autocomplete">To define later</df-md-card>
</div>

### Patterns

<div class="row row-cols-1 row-cols-sm-2 row-cols-xxl-3 g-6 mb-6">
<df-md-card title="Form" link="/patterns/form-pattern/overview">This pattern gives you general guidelines and good practices for creating a user-friendly form, ensuring a good way to collect user data. Forms are a fundamental element of many websites and applications, offering users input fields (from text fields to checkboxes, radio buttons, and select and others) to enter data and make selections.</df-md-card>
</div>
