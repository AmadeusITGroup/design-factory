---
order: 1
---

# Anatomy

<df-md-img containmode url="/assets/img/components/toggle/guidelines/anatomy_light.webp" darkurl="/assets/img/components/toggle/guidelines/anatomy_dark.webp" alt="Toggle anatomy" widthpx="1422" heightpx="502" widthpct="100"></df-md-img>

- **Control (1):** Is the interactive element that changes between on and off states.
- **State label (2):** Is the text placed after the control element, indicating the current state (e.g. "On", "Off").
- **Description label (3):** Is the text placed above, describing what the setting controls (e.g. "Wi-Fi").

The description label explains what is being modified, while the state label communicates its current value.

# Main variants: Do's and Don'ts

The Toggle has a single functional variant: **on / off**.

<df-md-img containmode url="/assets/img/components/toggle/guidelines/variants_light.webp" darkurl="/assets/img/components/toggle/guidelines/variants_dark.webp" alt="Toggle main variant" widthpx="800" heightpx="416" widthpct="100"></df-md-img>

<df-md-col-2>
<df-md-dos>

- Always place the state label after the Toggle.
- Keep state labels short and explicit ("On", "Off").
- Ensure the description label clearly describes the setting.
- Use Toggles in lists or settings pages where multiple options can be scanned quickly.

</df-md-dos>
<df-md-donts>

- Don't change the meaning of the Toggle depending on context.
- Don't replace the state label with icons or color only.
- Don't use ambiguous labels such as "Active" without context.

</df-md-donts>
</df-md-col-2>

<df-md-alert type="info" title="Green variant is deprecated.">

Previous variant with green color has been deprecated. Use the regular blue variant.

</df-md-alert>

# Interactions

- Clicking or tapping the Toggle **immediately switches** its state.
- The state label updates instantly to reflect the new value.
- No confirmation or secondary action is required.
- The Toggle supports interaction via:
  - Mouse
  - Keyboard
  - Touch input

**States supported:**

- Default (On / Off)
- Focus (On / Off)
- Disabled (On / Off)

When disabled, the Toggle remains visible but cannot be interacted with.

# Responsive behaviour

The Toggle works consistently across **desktop, tablet, and mobile** devices. Touch targets remain accessible on touch screens, and layout adapts without altering the component's meaning or interaction.

# Content/UX writing guidelines

- Use clear, concrete nouns for the description label (e.g. "Wi-Fi", "Dark mode").
- Avoid technical jargon when possible.
- Keep state labels consistent across the product ("On / Off").
- Do not include verbs in state labels.

<df-demo-alert-ux-guidelines />
