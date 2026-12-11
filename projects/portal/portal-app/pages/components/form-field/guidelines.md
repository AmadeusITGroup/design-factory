---
order: 1
---

# Anatomy

<df-md-alert type="info" title="The Form Field is a composed component that includes other sub-components.">The input area is a configurable slot that can hold any of the sub-components (e.g. Input, Select, Checkbox, Radio Buttons, or MultiLine). Each sub-component is documented separately, with its own variants, states, and usage notes.</df-md-alert>

<df-md-img containmode url="/assets/img/components/form-field/guidelines/anatomy_light.webp" darkurl="/assets/img/components/form-field/guidelines/anatomy_dark.webp" alt="Form field anatomy" widthpx="878" heightpx="574" widthpct="100"></df-md-img>

- **Label**: identifies the purpose of the field. It is visible by default and should remain so for accessibility. It can be hidden in some contexts where the field purpose is obvious (e.g. search bar). Mandatory indicators can be added where needed.
- **Input area**: container that hosts the active control (text input, select, checkbox group, radio button group, or multiline).
- **Help text**: used to provide formatting hints, context, or instructions before user interaction.
- **Error text**: shown conditionally after validation; it should be specific and actionable.
- **Icon (optional)**: may support context or status. It appears with the field and is aligned with validation behavior.

# Main variants: Do/Don't

The Form Field supports two orientations that control how the label and input area are arranged.

**Vertical layout**: The label sits above the input. This is the **default layout** for most forms and works best for scanning, readability, and mobile responsiveness.

**Horizontal layout**: The label is to the left of the input on the same row.

### Vertical

<df-md-img containmode url="/assets/img/components/form-field/guidelines/vertical_light.webp" darkurl="/assets/img/components/form-field/guidelines/vertical_dark.webp" alt="Vertical label placement" widthpx="528" heightpx="264" widthpct="100"></df-md-img>

### Horizontal

<df-md-img containmode url="/assets/img/components/form-field/guidelines/horizontal_light.webp" darkurl="/assets/img/components/form-field/guidelines/horizontal_dark.webp" alt="Horizontal label placement" widthpx="608" heightpx="200" widthpct="100"></df-md-img>

<df-md-col-2>
<df-md-dos>

- Use **vertical orientation** as the default for forms.
- Use **horizontal orientation** only in dense desktop layouts and always with short labels.
- Keep label and input aligned consistently within the same form section.

</df-md-dos>
<df-md-donts>

- Do not mix **vertical** and **horizontal** orientations within one form section.
- Do not use horizontal orientation on narrow viewports or mobile.
- Do not rely on horizontal layout for long labels.

</df-md-donts>
</df-md-col-2>

# Size variants

### Medium (default)

<df-md-img containmode url="/assets/img/components/form-field/guidelines/size_medium_light.webp" darkurl="/assets/img/components/form-field/guidelines/size_medium_dark.webp" alt="Medium size" widthpx="528" heightpx="264" widthpct="100"></df-md-img>

### Small

<df-md-img containmode url="/assets/img/components/form-field/guidelines/size_small_light.webp" darkurl="/assets/img/components/form-field/guidelines/size_small_dark.webp" alt="Small size" widthpx="528" heightpx="246" widthpct="100"></df-md-img>

### Large

<df-md-img containmode url="/assets/img/components/form-field/guidelines/size_large_light.webp" darkurl="/assets/img/components/form-field/guidelines/size_large_dark.webp" alt="Large size" widthpx="528" heightpx="288" widthpct="100"></df-md-img>

<df-md-col-2>
<df-md-dos>

- Use **medium size** as the default across forms.
- Maintain consistent sizing across all fields in the same form.

</df-md-dos>
<df-md-donts>

- Do not mix field sizes in the same form group.

</df-md-donts>
</df-md-col-2>

# States

The Form Field states are visual cues that communicate validity and provide clear feedback to users.

### Default

The neutral state of the Form Field, ready for user interaction. This state uses default text / placeholder text and validation is only triggered after user interaction.

<df-md-img containmode url="/assets/img/components/form-field/guidelines/state_default_light.webp" darkurl="/assets/img/components/form-field/guidelines/state_default_dark.webp" alt="Default state" widthpx="528" heightpx="264" widthpct="100"></df-md-img>

### Error

Activated when validation fails on the field value. The input border turns red to draw attention, and the error message appears to help users correct the issue.

<df-md-img containmode url="/assets/img/components/form-field/guidelines/state_error_light.webp" darkurl="/assets/img/components/form-field/guidelines/state_error_dark.webp" alt="Error state" widthpx="528" heightpx="316" widthpct="100"></df-md-img>

<df-md-col-2>
<df-md-dos>

- Use the error state with a clear, actionable error message.
- Keep the neutral state visible by default until validation is triggered.

</df-md-dos>
<df-md-donts>

- Do not use disabled state where the user needs to enter mandatory information.
- Do not keep error messages vague. Always explain what needs to change.

</df-md-donts>
</df-md-col-2>

# Sub-atom field types

### → Input

<div class="row row-cols-1 row-cols-xxl-2 g-6 mb-8">
<div>
<p>The default text input field.</p>
<p>Supports <strong>6 configurations</strong>: Default, Filled, Password, Badges, Addon, and Dropdown.</p>
<p><strong>Left icon:</strong> Use for contextual cues that describe the field's purpose (e.g. search, calendar, email). It is non-interactive and helps users quickly identify the input type.</p>
<p><strong>Right icon:</strong> Use for actions the user can perform on the field value (e.g. clear, reveal password, copy). It is interactive and responds to click or tap.</p>
<p><strong>Clearance:</strong> One-click clear button to reset the field value.</p>
<p><strong>Focused state:</strong> Visual highlight when the field is actively being edited.</p>
<p><strong>Keyboard navigation:</strong> Users can Tab into the field and Shift+Tab out. Right icons are focusable via Tab within the field and activated with Enter or Space.</p>
</div>
<div>
<df-md-card link="/components/input"></df-md-card>
</div>
</div>

### → Select

<div class="row row-cols-1 row-cols-xxl-2 g-6 mb-8">
<div>
<p>A selection field that lets users pick from a predefined list of options, supporting <strong>single and multiple selection</strong> modes.</p>
<p><strong>Grouping:</strong> Options can be organized into titled groups for easier scanning.</p>
<p><strong>Titles:</strong> Optional section headers within the option list.</p>
<p><strong>Open/Closed:</strong> The list panel can be toggled open or closed.</p>
</div>
<div>
<df-md-card link="/components/select"></df-md-card>
</div>
</div>

### → Checkbox & Checkbox Group

<div class="row row-cols-1 row-cols-xxl-2 g-6 mb-8">
<div>
<p>Binary or multi-option selection supporting <strong>three states</strong>: Yes, No, and Indeterminate.</p>
<p><strong>Checkbox:</strong> Individual toggle for a single boolean value.</p>
<p><strong>Checkbox Group:</strong> Multiple checkboxes grouped with optional indentation and error state.</p>
</div>
<div>
<df-md-card link="/components/checkbox"></df-md-card>
</div>
</div>

### → Radio Button & Radio Button Group

<div class="row row-cols-1 row-cols-xxl-2 g-6 mb-8">
<div>
<p>Exclusive <strong>single-choice selection</strong> where only one option can be active at a time.</p>
<p><strong>Radio Button:</strong> Individual option with selected/unselected states.</p>
<p><strong>Radio Button Group:</strong> A set of mutually exclusive options with optional mandatory and error states.</p>
</div>
<div>
<df-md-card link="/components/radio"></df-md-card>
</div>
</div>

# Shared elements

The following **shared elements** are **reusable building blocks** used across all Form Field types. They ensure **visual and behavioral consistency** whether the field holds an Input, Select, Checkbox, or any other sub-component. Each shared element scales with the Form Field size (**Small, Medium, Large**) and has its own dedicated documentation.

### Label

<df-md-img containmode url="/assets/img/components/form-field/guidelines/shared_label_light_selected.webp" darkurl="/assets/img/components/form-field/guidelines/shared_label_dark_selected.webp" alt="Shared label element" widthpx="528" heightpx="368" widthpct="100"></df-md-img>

Displays the **field name** above or beside the input. Supports a **mandatory indicator** (asterisk) and an optional **info icon**. The label is **visible by default** and should remain so for **accessibility**. Hide it only when the field's purpose is unambiguous from context (e.g. a standalone search bar).

### Error

<df-md-img containmode url="/assets/img/components/form-field/guidelines/shared_error_light_selected.webp" darkurl="/assets/img/components/form-field/guidelines/shared_error_dark_selected.webp" alt="Shared error element" widthpx="528" heightpx="368" widthpct="100"></df-md-img>

Displays a **validation error message** below the field when the **input value is invalid**. Styled in **red** for immediate visibility with an **error icon** for accessibility.

### Help text

<df-md-img containmode url="/assets/img/components/form-field/guidelines/shared_helptext_light_selected.webp" darkurl="/assets/img/components/form-field/guidelines/shared_helptext_dark_selected.webp" alt="Shared help text element" widthpx="528" heightpx="368" widthpct="100"></df-md-img>

Provides **supplementary guidance** below the field. Use it for **formatting hints, character limits, or contextual instructions**.

# Content/UX writing guidelines

<p><strong>Labels:</strong> Use clear, concise labels (1-3 words). Start with a capital letter. Avoid ending with a colon. Use sentence case.</p>

<p><strong>Placeholders:</strong> Provide a formatting example or short hint (e.g. "DD/MM/YYYY", "e.g. John Doe"). Never use the placeholder as a substitute for the label.</p>

<p><strong>Help text:</strong> Keep it to one sentence. Focus on constraints or expectations ("Must be at least 8 characters", "Only .pdf and .docx files accepted"). Avoid repeating the label.</p>

<p><strong>Error messages:</strong> Be specific and actionable. Say what went wrong and how to fix it ("Enter a valid email address" rather than "Invalid input"). Use sentence case without a period.</p>

For form validation, refer to the dedicated [Form validation patterns documentation](/patterns/form-pattern/overview#errors-and-feedback).

<df-demo-alert-ux-guidelines />
