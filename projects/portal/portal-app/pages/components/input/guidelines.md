---
order: 1
---

# Anatomy

<df-md-alert type="info" title="The Form Field is a composed component that includes other sub-components.">

The input area is a configurable slot that can hold any of the sub-components like Input, Select, Checkbox, Radio Button, or Multiline. Each sub-component is documented separately with its own variants, states, and guidelines.

</df-md-alert>

<df-md-img containmode url="/assets/img/components/input/guidelines/anatomy_light.webp" darkurl="/assets/img/components/input/guidelines/anatomy_dark.webp" alt="Input anatomy" widthpx="922" heightpx="360" widthpct="100"></df-md-img>

- **Left icon (1)** is an optional visual cue on the left side of the input. It indicates the field's purpose (e.g. a search icon, a calendar icon). Can be shown or hidden as needed.
- **Placeholder / Content (2)** is the text entry area. It shows placeholder text when empty (greyed, italic) and the user's input when filled. The placeholder should hint at the expected format or value.
- **Right icon / Action button (3)** sits on the right side of the input. Depending on the configuration, it can be a decorative icon, a password visibility toggle, a dropdown caret, or an addon label. Can be shown or hidden as needed.

# Main variants: Do/Don't

The Input supports seven configurations that control internal layout and behavior.

### Default

<df-md-img containmode url="/assets/img/components/input/guidelines/config_default_light.webp" darkurl="/assets/img/components/input/guidelines/config_default_dark.webp" alt="Input default configuration" widthpx="528" heightpx="200" widthpct="100"></df-md-img>

Single-line entry for plain text values.

### Filled

<df-md-img containmode url="/assets/img/components/input/guidelines/config_filled_light.webp" darkurl="/assets/img/components/input/guidelines/config_filled_dark.webp" alt="Input filled configuration" widthpx="528" heightpx="200" widthpct="100"></df-md-img>

Single-line entry that starts from pre-filled content.

### Password

<df-md-img containmode url="/assets/img/components/input/guidelines/config_password_light.webp" darkurl="/assets/img/components/input/guidelines/config_password_dark.webp" alt="Input password configuration" widthpx="528" heightpx="200" widthpct="100"></df-md-img>

Masked characters with a visibility toggle for sensitive content.

### Badges

<df-md-img containmode url="/assets/img/components/input/guidelines/config_badges_light.webp" darkurl="/assets/img/components/input/guidelines/config_badges_dark.webp" alt="Input badges configuration" widthpx="1028" heightpx="424" widthpct="100"></df-md-img>

Tokenized multi-value entry where each value is represented as a badge.

### Addon

<df-md-img containmode url="/assets/img/components/input/guidelines/config_addon_light.webp" darkurl="/assets/img/components/input/guidelines/config_addon_dark.webp" alt="Input addon configuration" widthpx="1424" heightpx="200" widthpct="100"></df-md-img>

Prefix or suffix label attached to the field, such as currency or unit.

### Dropdown

<df-md-img containmode url="/assets/img/components/input/guidelines/config_dropdown_light.webp" darkurl="/assets/img/components/input/guidelines/config_dropdown_dark.webp" alt="Input dropdown configuration" widthpx="1424" heightpx="200" widthpct="100"></df-md-img>

Selectable value trigger used when the list is small and local.

### Multiline

<df-md-img containmode url="/assets/img/components/input/guidelines/config_multiline_light.webp" darkurl="/assets/img/components/input/guidelines/config_multiline_dark.webp" alt="Input multiline configuration" widthpx="798" heightpx="512" widthpct="100"></df-md-img>

Multi-line text area for longer content such as comments, descriptions, or messages.

<df-md-col-2>
<df-md-dos>

- Use the Default configuration as the starting point for standard text entry fields.
- Use Password for sensitive data. Do not show passwords in clear text by default.
- Use Addon when the value requires a unit or prefix, for example currency, weight, or protocol.

</df-md-dos>
<df-md-donts>

- Don't use Dropdown when you need full filtering and search. Use the [Select](/components/select/examples) sub-component.
- Don't combine Badges with Addon.
- Don't use Filled to show static data. Use **Readonly** state for non-editable values.

</df-md-donts>
</df-md-col-2>

# Size variants

### Medium (default)

<df-md-img containmode url="/assets/img/components/input/guidelines/size_medium_light.webp" darkurl="/assets/img/components/input/guidelines/size_medium_dark.webp" alt="Input medium size" widthpx="728" heightpx="200" widthpct="100"></df-md-img>

### Small

<df-md-img containmode url="/assets/img/components/input/guidelines/size_small_light.webp" darkurl="/assets/img/components/input/guidelines/size_small_dark.webp" alt="Input small size" widthpx="728" heightpx="188" widthpct="100"></df-md-img>

### Large

<df-md-img containmode url="/assets/img/components/input/guidelines/size_large_light.webp" darkurl="/assets/img/components/input/guidelines/size_large_dark.webp" alt="Input large size" widthpx="728" heightpx="224" widthpct="100"></df-md-img>

<df-md-col-2>
<df-md-dos>

- Use Medium (36 px) as the standard size for most form layouts.
- Use Small (30 px) in dense data-entry contexts, for example tables, toolbars, and compact filters.
- Use Large (48 px) for prominent single-field entry points, such as search bars.

</df-md-dos>
<df-md-donts>

- Don't mix Input sizes within the same form group.
- Don't use Large in dense layouts where vertical rhythm and alignment matter.

</df-md-donts>
</df-md-col-2>

# States

The Input component has four states that communicate its current interactivity level.

### Default

The resting state of the Form Field, ready for user interaction. The input area displays placeholder text when empty. Interactive elements remain accessible.

<df-md-img containmode url="/assets/img/components/input/guidelines/state_default_light.webp" darkurl="/assets/img/components/input/guidelines/state_default_dark.webp" alt="Input default state" widthpx="728" heightpx="200" widthpct="100"></df-md-img>

### Error

Activated when validation fails. The border becomes red and the error message replaces help text with an actionable description.

<df-md-img containmode url="/assets/img/components/input/guidelines/state_error_light.webp" darkurl="/assets/img/components/input/guidelines/state_error_dark.webp" alt="Input error state" widthpx="728" heightpx="252" widthpct="100"></df-md-img>

### Disabled

Non-interactive and visually dimmed. The user cannot focus, click, or type.

<df-md-img containmode url="/assets/img/components/input/guidelines/state_disabled_light.webp" darkurl="/assets/img/components/input/guidelines/state_disabled_dark.webp" alt="Input disabled state" widthpx="728" heightpx="200" widthpct="100"></df-md-img>

### Readonly

Displays value without allowing edits. Still focusable and selectable for copy actions.

<df-md-img containmode url="/assets/img/components/input/guidelines/state_readonly_light.webp" darkurl="/assets/img/components/input/guidelines/state_readonly_dark.webp" alt="Input readonly state" widthpx="728" heightpx="200" widthpct="100"></df-md-img>

# Parent component

Input is a sub-component that lives inside the Form Field component. It handles only the text entry area. The surrounding context is provided by the parent.

### Form Field

Input is always used inside a Form Field. The parent provides label, help text, error message, and mandatory indicator. See [Form Field](/components/form-field/overview) for composition details.

### Sibling sub-components

Other sub-components that can replace Input inside Form Field: [Select](/components/select/examples), [Checkbox](/components/checkbox/examples) and [Radio button](/components/radio/overview).

### Shared elements

Label, Error, Help text, Addon, and Mandatory indicator are shared elements documented in the Form Field page.

# Content/UX writing guidelines

- **Placeholders**: provide a format hint that disappears on focus, for example **DD/MM/YYYY** or **e.g. John Doe**.
- **Filled values**: use representative values that match expected format.
- **Password hints**: placeholders can state minimum requirements, such as **At least 8 characters**.
- **Addon labels**: keep unit labels short, ideally 1 to 4 characters.
- **Badge tokens**: show full values. Avoid truncating values inside badges.

<df-demo-alert-ux-guidelines />
