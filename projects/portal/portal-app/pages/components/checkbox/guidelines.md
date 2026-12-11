---
order: 1
---

<df-md-alert type="info" title="The Form Field is a composed component that includes other sub-components.">

The input area is a configurable slot that can hold any of the sub-components like **Input**, **Select**, **Checkbox**, **Radio Button**, or **Multiline**. Each sub-component is documented separately with its own variants, states, and guidelines.

</df-md-alert>

# Anatomy

<df-md-img containmode url="/assets/img/components/checkbox/guidelines/anatomy_light.webp" darkurl="/assets/img/components/checkbox/guidelines/anatomy_dark.webp" alt="Checkbox anatomy" widthpx="480" heightpx="384" widthpct="100"></df-md-img>

- **Checkbox box (1)** is the square selection indicator. It displays one of three visual states: empty (unchecked), a checkmark icon (checked), or a horizontal dash (**indeterminate**). The box has a visible border in default state and a filled background when checked or **indeterminate**.
- **Label (2)** is the text displayed next to the checkbox box. It describes the option the user is selecting. The label is always visible and clickable, tapping or clicking the label toggles the checkbox state.

# Main variants: Do/Don't

The Checkbox supports the following **configurations**:

## Unchecked

The **default state** when no selection has been made.

<df-md-img containmode url="/assets/img/components/checkbox/guidelines/config_unchecked_light.webp" darkurl="/assets/img/components/checkbox/guidelines/config_unchecked_dark.webp" alt="Unchecked checkbox" widthpx="254" heightpx="176" widthpct="100"></df-md-img>

## Checked

The **selected state**. The checkbox shows a checkmark icon.

<df-md-img containmode url="/assets/img/components/checkbox/guidelines/config_checked_light.webp" darkurl="/assets/img/components/checkbox/guidelines/config_checked_dark.webp" alt="Checked checkbox" widthpx="254" heightpx="176" widthpct="100"></df-md-img>

## Indeterminate

A **partial state** used in parent-child hierarchies when only some child items are selected.

<df-md-img containmode url="/assets/img/components/checkbox/guidelines/config_indeterminate_light.webp" darkurl="/assets/img/components/checkbox/guidelines/config_indeterminate_dark.webp" alt="Indeterminate checkbox" widthpx="254" heightpx="176" widthpct="100"></df-md-img>

## Self mandatory

A **required checkbox state**. Requirement is visually communicated and validated by the **parent form field**.

<df-md-img containmode url="/assets/img/components/checkbox/guidelines/config_mandatory_light.webp" darkurl="/assets/img/components/checkbox/guidelines/config_mandatory_dark.webp" alt="Mandatory checkbox" widthpx="270" heightpx="176" widthpct="100"></df-md-img>

<df-md-col-2>
<df-md-dos>

- Use **clear, explicit labels** so users understand the consequence of each selection.
- Use **indeterminate** only in **parent-child collections**.
- Keep checkbox labels **concise** and **scannable**.

</df-md-dos>
<df-md-donts>

- Don’t use **indeterminate** as a final persisted user choice.
- Don’t combine **checkbox** and **radio** semantics for the same decision set.
- Don’t rely on **color alone** to communicate state.

</df-md-donts>
</df-md-col-2>

# Checkbox Group

A **Checkbox Group** is a container that wraps multiple Checkbox items into a cohesive **multi-selection control**. Unlike a **Radio Button Group**, a Checkbox Group allows the user to select any number of options, zero, one, or many, simultaneously.

<df-md-img containmode url="/assets/img/components/checkbox/guidelines/config_group_proposer_light.webp" darkurl="/assets/img/components/checkbox/guidelines/config_group_proposer_dark.webp" alt="Checkbox group" widthpx="564" heightpx="400" widthpct="100"></df-md-img>

## How it works

The group stacks checkboxes vertically and treats each selection independently. Checking or unchecking one option has no effect on the others. This makes it ideal for **multi-select scenarios** such as filter panels, feature toggles, or consent lists. The group delegates its **label**, **required indicator**, and **error message** to the parent form field. This means the group itself carries no visible title, it relies on the form field to display the question (e.g. "Select your interests") and validation feedback (e.g. "Please select at least one option").

## Indentation (parent-child)

The Checkbox Group supports a **hierarchical configuration** with a parent checkbox and indented children. The parent checkbox reflects the aggregate state of its children: **fully checked** when all children are checked, **unchecked** when none are, and **indeterminate** when only some are selected. Toggling the parent checks or unchecks all children at once.

## Error state

When **validation fails**, for example, no option is selected in a required group, all checkboxes within the group switch to the **error state**. Their borders turn red, and the parent Form Field displays an error message below the group. Once the user selects a valid option, the error state clears automatically.

## Usage guidelines

- Use a **Checkbox Group** when the user can select multiple options from a list.
- For **mutually exclusive choices** (only one allowed), use a **Radio Button Group** instead.
- Use the indented **parent-child pattern** when options have a natural hierarchy (e.g. "Select all" with sub-options).
- Always wrap the group inside a **Form Field** to provide a visible label and error messaging.

# Size variants

## Medium (default)

<df-md-img containmode url="/assets/img/components/checkbox/guidelines/size_medium_light.webp" darkurl="/assets/img/components/checkbox/guidelines/size_medium_dark.webp" alt="Checkbox medium size" widthpx="254" heightpx="176" widthpct="100"></df-md-img>

## Small

<df-md-img containmode url="/assets/img/components/checkbox/guidelines/size_small_light.webp" darkurl="/assets/img/components/checkbox/guidelines/size_small_dark.webp" alt="Checkbox small size" widthpx="240" heightpx="176" widthpct="100"></df-md-img>

## Large

<df-md-img containmode url="/assets/img/components/checkbox/guidelines/size_large_light.webp" darkurl="/assets/img/components/checkbox/guidelines/size_large_dark.webp" alt="Checkbox large size" widthpx="267" heightpx="182" widthpct="100"></df-md-img>

<df-md-col-2>
<df-md-dos>

- Use one size consistently in a given form section.
- Use medium by default unless density constraints require small or large.
- Keep tap targets accessible for touch contexts.

</df-md-dos>
<df-md-donts>

- Don't mix sizes without hierarchy purpose.
- Don't use small size when readability or touch accuracy would be impacted.

</df-md-donts>
</df-md-col-2>

# States

## Default

The resting state of the Checkbox, ready for user interaction. The checkbox box has a **neutral border** and the label text is fully readable. The user can click, tap, or use keyboard to toggle the selection. This is the initial state for every Checkbox on page load.

<df-md-img containmode url="/assets/img/components/checkbox/guidelines/state_default_light.webp" darkurl="/assets/img/components/checkbox/guidelines/state_default_dark.webp" alt="Checkbox default state" widthpx="254" heightpx="176" widthpct="100"></df-md-img>

## Error

Activated when **validation fails**, for example, when a required Checkbox is left unchecked on form submission. The checkbox border turns red to draw attention, and the parent Form Field displays an **error message**. The checkbox remains interactive so the user can correct the issue immediately.

<df-md-img containmode url="/assets/img/components/checkbox/guidelines/state_error_light.webp" darkurl="/assets/img/components/checkbox/guidelines/state_error_dark.webp" alt="Checkbox error state" widthpx="254" heightpx="176" widthpct="100"></df-md-img>

## Disabled

The checkbox is **non-interactive** and visually dimmed. The user cannot focus, click, or toggle it. Used when an option is temporarily unavailable due to a condition, permission, or dependency on another field. Both unchecked and checked checkboxes can be disabled.

<df-md-img containmode url="/assets/img/components/checkbox/guidelines/state_disabled_light.webp" darkurl="/assets/img/components/checkbox/guidelines/state_disabled_dark.webp" alt="Checkbox disabled state" widthpx="254" heightpx="176" widthpct="100"></df-md-img>

## Focused

The checkbox has **keyboard focus**, indicated by a visible **focus ring** around the checkbox box. The user can toggle the selection using the Space key. Focus states exist for both Default and Error modes, ensuring keyboard users always know which element is active.

<df-md-img containmode url="/assets/img/components/checkbox/guidelines/state_focused_light.webp" darkurl="/assets/img/components/checkbox/guidelines/state_focused_dark.webp" alt="Checkbox focused state" widthpx="254" heightpx="176" widthpct="100"></df-md-img>

# Parent element

**Checkbox** is designed to live inside a form field container. It handles only the selection control and its label, the surrounding context like help text and validation is provided by the parent.

## Form Field

**Checkbox** is always used inside a **Form Field**. The **Form Field** provides the surrounding structure: label, help text, error message, and mandatory indicator. **Checkbox** never appears standalone, it relies on the **Form Field** for context, validation feedback, and accessibility wiring. See the **Form Field** documentation for the full composition pattern.

## Related elements

Other elements that can be used inside a form field: **Text Input**, **Select**, **Radio Button**, and **Multiline**. Each has its own dedicated documentation.

## Shared elements

**Label**, **Error**, **Help text**, and **Mandatory indicator** are shared elements documented in the **Form Field** documentation.

# Content/UX writing guidelines

**Checkbox labels**: Write clear, concise labels that describe the option in positive terms (e.g. "Receive email notifications" rather than "Do not disable email notifications"). Each label should make sense independently, without needing to read the other options.

**Group labels**: When using a Checkbox Group, the parent Form Field label should describe the category (e.g. "Notification preferences", "Dietary requirements"). Keep it short and descriptive.

**Mandatory checkboxes**: For required selections (e.g. consent forms), make the requirement explicit in the label or help text ("You must agree to continue"). The asterisk alone is not sufficient.

**Indeterminate parent labels**: The parent checkbox label in an indented group should describe the collection (e.g. "Select all", "All permissions"). It should be clear that toggling it affects all child options.

<df-demo-alert-ux-guidelines />
