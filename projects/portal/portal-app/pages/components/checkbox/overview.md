---
order: 0
---

# General usage

<df-md-img containmode url="/assets/img/components/checkbox/overview/general_usage_light.webp" darkurl="/assets/img/components/checkbox/overview/general_usage_dark.webp" alt="Checkbox general usage" widthpx="718" heightpx="400" widthpct="100"></df-md-img>

Use the **Checkbox** when users need to select one or more options from a visible list of choices. It works well inside **forms** and replaces a text input when the field requires **binary** or **multi-selection** input.

**Checkbox** supports three **selection states**:

- **Unchecked** (no selection made)
- **Checked** (option is selected, shows a checkmark)
- **Indeterminate** (partial selection, used in parent-child hierarchies when some but not all children are selected)

The **Checkbox Group** wraps multiple checkboxes into a single, manageable unit. It supports two configurations:

- **Basic** (a flat list of options)
- **With indentation** (a hierarchical structure with a parent checkbox controlling child options)

<df-md-col-2>
<df-md-dos>

- Use checkboxes when users can select **multiple options** simultaneously from a list.
- Use the **indeterminate** state for a parent checkbox with child options to reflect **partial selection**.
- Always provide a **visible label** next to each checkbox.
- Keep labels concise and use the **Checkbox Group** component for good semantic structure.

</df-md-dos>
<df-md-donts>

- Don't use checkboxes when only one option can be selected from a group. Use **Radio Buttons** instead.
- Don't use a standalone checkbox outside of a **form field** when you need parent-level label, help text, or error context.
- Don't use **indeterminate** state as a standalone selectable option. It should only be set programmatically based on child selections.

</df-md-donts>
</df-md-col-2>

# Related elements and patterns: when to use which?

## Elements

Checkbox is typically used inside a **form field**. It replaces a text input when the field requires **selection-based input** rather than text entry. When placed inside a form field, the parent container provides the **label**, **help text**, **error message**, and **required indicator**. Checkbox handles only the selection control and its associated label text. For other entry types, see related elements: **Text Input**, **Select**, **Radio Button**, and **Textarea**.

<div class="row row-cols-1 row-cols-sm-2 g-6 mb-6">
<df-md-card link="/components/input">Text Input</df-md-card>
<df-md-card link="/components/select">Select</df-md-card>
<df-md-card link="/components/radio">Radio Button</df-md-card>
</div>

## Patterns

Checkbox is commonly used within **Form patterns** for settings pages, preference panels, filter interfaces, and consent forms. When multiple checkboxes need to be grouped, the **Checkbox Group** provides the proper structure and accessibility semantics.

<div class="row row-cols-1 row-cols-sm-2 row-cols-xxl-3 g-6 mb-6">
<df-md-card link="/patterns/form-pattern">Form</df-md-card>
</div>
