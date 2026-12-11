---
order: 0
---

# General usage

<df-md-img containmode url="/assets/img/components/input/overview/general_usage_light.webp" darkurl="/assets/img/components/input/overview/general_usage_dark.webp" alt="Input general usage" widthpx="610" heightpx="488" widthpct="100"></df-md-img>

Use the Input component for any single-line text entry within a Form Field. It is the default sub-component and the most commonly used configuration.

Input supports different configurations:

- **Default**: plain text entry
- **Password**: masked characters with a visibility toggle
- **Badges**: tokenized multi-value entry
- **Addon**: prefixed or suffixed labels such as currency or units
- **Dropdown**: a selectable value trigger
- **Multiline**: multi-line text entry

Each configuration adapts its internal layout while maintaining a consistent structure within the Form Field. Input also offers optional left and right icons, a clearance button, and a focus indicator to reinforce the active state.

<df-md-col-2>
<df-md-dos>

- Use Input as the default configuration in Form Field for standard text entry, such as names, emails, search queries, and URLs.
- Always provide a meaningful placeholder that hints at the expected format, for example: **DD/MM/YYYY** or **john.doe&#64;email.com**.
- Use the Password configuration for sensitive data entry. Never display passwords in plain text by default.
- Use the Clearance button for search inputs or fields the user frequently resets.

</df-md-dos>
<df-md-donts>

- Don't use Input for multi-line text. Use the **Multiline** sub-component instead.
- Don't use the Dropdown configuration when you need full select behavior with search or filtering. Use [Select](/components/select/examples) instead.
- Don't place icons on both sides if they do not serve distinct purposes.
- Don't use the Filled configuration to display static, non-editable values. Use **Readonly** state instead.

</df-md-donts>
</df-md-col-2>

# Related components and patterns: when to use which?

### Components

Input is a sub-component of the Form Field component. It is the default configuration and the most commonly used field type. For other entry types, see the sibling sub-components below.

<div class="row row-cols-1 row-cols-sm-2 row-cols-xxl-3 g-6 mb-6">
  <df-md-card link="/components/select"></df-md-card>
  <df-md-card link="/components/checkbox"></df-md-card>
  <df-md-card link="/components/radio"></df-md-card>
  <div></div>
  <div></div>
</div>

### Patterns

Input is also used as a foundation element in larger UX patterns. Use the Form pattern for guidance on field grouping, ordering, and validation behavior.

<div class="row row-cols-1 row-cols-sm-2 row-cols-xxl-3 g-6 mb-6">
  <df-md-card link="/patterns/form-pattern"></df-md-card>
  <div></div>
  <div></div>
</div>
