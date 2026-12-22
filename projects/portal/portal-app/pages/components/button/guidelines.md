---
order: 1
---

# Anatomy

<df-md-img containmode url="assets/img/components/button/guidelines/anatomy_light.webp" darkurl="assets/img/components/button/guidelines/anatomy_dark.webp" alt="Button anatomy" widthpx="894" heightpx="438" widthpct="100"></df-md-img>

A button is built from consistent structural elements to keep interaction predictable and scannable:

1. **Container** - The clickable area with padding that ensures a comfortable hit area, even when only an icon is present. It can appear solid, outlined or not be visible at all (text).
2. **Label** - A short, action-oriented text string that clearly communicates what happens on click. Labels are mandatory for default buttons.
3. **Left icon** (optional) - Helps reinforce the button's intent with a visual cue placed before the label.
4. **Right icon** (optional) - Often used to indicate navigation or forward motion (e.g. arrow).
5. **Icon** - For icon-only buttons.

# Main variants: Do/Don't

## Solid

Solid buttons are the most emphatic and represent the main action on a view. Use them for primary calls-to-action representing the single most important thing a user can do on a given screen.

<df-md-img containmode url="assets/img/components/button/guidelines/solid_light.webp" darkurl="assets/img/components/button/guidelines/solid_dark.webp" alt="Solid button variant" widthpx="676" heightpx="200" widthpct="100"></df-md-img>

<df-md-col-2>
<df-md-dos>

- Use one solid button per view to guide users to the main outcome (for example: "Save changes", "Submit form", "Create invoice").
- Place the solid button in a consistent location across similar views (for example, bottom-right in forms) to reduce decision-making effort.

</df-md-dos>
<df-md-donts>

- Don't use multiple solid buttons in the same context as they would all look equally important; use outline or text for alternatives.
- Don't use solid buttons for low-commitment or exploratory actions (like "View details"); this dilutes their primary meaning.

</df-md-donts>
</df-md-col-2>

## Outline

Use outline for secondary elements as it creates visual hierarchy with the solid button. Their quieter contrast, lighter weight, and reduced scale help the primary action stand out without effort.

<df-md-img containmode url="assets/img/components/button/guidelines/outline_light.webp" darkurl="assets/img/components/button/guidelines/outline_dark.webp" alt="Outline button variant" widthpx="676" heightpx="200" widthpct="100"></df-md-img>

<df-md-col-2>
<df-md-dos>

- Use outline buttons for actions that are relevant but not the main goal of the page, e.g. "Cancel", "Back", or alternative options.
- Pair an outline button with a primary solid button when users must weigh a main vs. alternative choice (e.g. "Save" vs. "Discard").

</df-md-dos>
<df-md-donts>

- Don't use outline buttons alone in critical flows where one action clearly drives the outcome; in those cases, a primary solid button should exist.
- Don't style destructive actions as outline primary (blue) if they are truly high risk; use the danger status (red) to differentiate them clearly.

</df-md-donts>
</df-md-col-2>

## Text

Tertiary buttons (text appearance) are the least emphatic and are used only for truly low-stakes or supplemental actions, like removing a filter or category.

<df-md-img containmode url="assets/img/components/button/guidelines/text_light.webp" darkurl="assets/img/components/button/guidelines/text_dark.webp" alt="Text button variant" widthpx="676" heightpx="200" widthpct="100"></df-md-img>

<df-md-col-2>
<df-md-dos>

- Use text buttons for low-priority, contextual actions such as "Learn more", "Show details", or secondary options within a block of text.
- Use text buttons when the action should be available but should not distract from the primary task on the screen.
- Use a tertiary button for destructive actions only when the impact is low, localized, and easily reversible.

</df-md-dos>
<df-md-donts>

- Don't use text buttons for high-risk or critical actions; users might overlook them or misinterpret their importance.
- Don't rely on subtle text buttons in dense interfaces where users expect strong action affordances; consider outline or solid instead.

</df-md-donts>
</df-md-col-2>

# Other variants:

## Icon only

Icon-only buttons use one icon with no visible label.

<df-md-img containmode url="assets/img/components/button/guidelines/icon_only_light.webp" darkurl="assets/img/components/button/guidelines/icon_only_dark.webp" alt="Icon-only button variant" widthpx="392" heightpx="392" widthpct="100"></df-md-img>

<df-md-col-2>
<df-md-dos>

- Use icon-only buttons in dense toolbars, table headers, or compact layouts where space is limited and the icon has a widely recognized meaning (e.g. edit, delete, filter, more).
- Provide an accessible label (e.g. via aria-label) and show a tooltip with the same text on hover and keyboard focus in desktop contexts.

</df-md-dos>
<df-md-donts>

- Do not use icon-only buttons for primary actions or unclear interactions. Only use them in specific contexts where the icon's meaning is obvious; otherwise, prefer labeled buttons.
- Limit the use of multiple icon-only actions to contexts where users are expected to recognize them (e.g., expert or productivity tools). For less frequent or less obvious actions, use labels to reduce cognitive load.

</df-md-donts>
</df-md-col-2>

## Mirror

Mirror is a configuration that adapts the button's colors to maintain adequate contrast on dark or high-contrast backgrounds.

<df-md-img containmode url="assets/img/components/button/guidelines/mirror_light.webp" darkurl="assets/img/components/button/guidelines/mirror_dark.webp" alt="Mirror button variant" widthpx="1020" heightpx="200" widthpct="100"></df-md-img>

<df-md-col-2>
<df-md-dos>

- Use mirror when a button is placed on dark surfaces such as app bars, overlays, or dark sections, and the basic configuration would not meet contrast guidelines.
- Keep the same appearance and status logic (solid/outline/text, primary/danger/neutral) when switching to mirror so the hierarchy remains consistent.

</df-md-dos>
<df-md-donts>

- Don't use mirror purely for stylistic variation on light backgrounds; its purpose is to ensure readability and accessibility.
- Don't mix basic and mirror configurations on the same surface without a clear reason; this can confuse users about where they are in the interface.

</df-md-donts>
</df-md-col-2>

# Disabled status

Used when the button's action is temporarily unavailable. The button appears greyed out and is not interactive. Always provide context to the user explaining why the action is unavailable (e.g. through helper text or inline message).

<df-md-img containmode url="assets/img/components/button/guidelines/disabled_light.webp" darkurl="assets/img/components/button/guidelines/disabled_dark.webp" alt="Disabled button state" widthpx="788" heightpx="200" widthpct="100"></df-md-img>

<df-md-col-2>
<df-md-dos>

- Use disabled buttons to indicate actions that are temporarily unavailable due to system state or missing prerequisites (e.g. loading, unavailable data).
- Provide clear guidance near the control, use helper text, inline validation, or contextual messaging to explain why the action is disabled and what the user must do to enable it.

</df-md-dos>
<df-md-donts>

- Don't rely solely on the disabled state to teach users what to do. If the reason is unclear, users may think the interface is broken; always pair with explanatory text.
- Don't use disabled buttons for actions that will never become available. If an action is permanently restricted (permissions, plan limits), hide it or replace it with an explanatory pattern instead.

</df-md-donts>
</df-md-col-2>

# Sizes

Buttons are available in multiple sizes (small, medium, large), but medium is the default and recommended size for most desktop and web use cases. When choosing a size, users should use the same size consistently across related elements within the same view or section.

<df-md-img containmode url="assets/img/components/button/guidelines/sizes_light.webp" darkurl="assets/img/components/button/guidelines/sizes_dark.webp" alt="Button sizes" widthpx="786" heightpx="224" widthpct="100"></df-md-img>

# Responsive behaviour

On smaller screens, buttons may expand to fill the full available width (full-width button) when they are the primary action. Ensure touch targets are large enough (minimum 44×44px) to meet mobile accessibility requirements. In constrained horizontal layouts like navbars, prefer Icon-only buttons.

# Content/UX writing guidelines

Be clear, concise, and action-driven as button labels must communicate the outcome of the action immediately. Always start with a verb that describes what clicking the button will do (e.g., "Save", "Create invoice", "Send report").

Match the label to the button's status as each status communicates a different level of impact:

- Primary → standard, forward-moving actions
- Danger → destructive or high-risk actions
- Neutral → low-commitment, icon-only or contextual actions

Avoid vague labels. Let the button's appearance and status do part of the work. Keep in mind that solid, outline, and text appearances already express hierarchy. Don't write "Click to" or "Please" in the label.
Use one to three words maximum. Buttons are not descriptions or instructions.

<df-demo-alert-ux-guidelines />
