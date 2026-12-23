---
order: 0
---

# General usage

<df-md-img containmode url="assets/img/components/button/overview/general_usage_light.webp" darkurl="assets/img/components/button/overview/general_usage_dark.webp" alt="Button general usage overview" widthpx="1084" heightpx="416" widthpct="100"></df-md-img>

Buttons follow a three-level hierarchy (solid, outline, text) based on their importance within a page. Use this hierarchy to distinguish primary, secondary, and tertiary actions, such as submitting forms, opening dialogs, or navigating.

<df-md-col-2>
<df-md-dos>

- Use a single "solid" button to represent the main outcome of a view or flow; secondary actions should use outline or text appearances.
- Choose the button status based on the risk and impact of the action: use danger for destructive or high-risk actions, primary for standard actions, and neutral for icon-only actions that live in navigation or global areas.
- Write short, action-driven button labels that clearly describe the outcome (e.g., "Save", "Create invoice", "Send").
- Place buttons close to the content or object they act on, so users immediately understand what will change when they click.

</df-md-dos>
<df-md-donts>

- Don't present multiple solid buttons in the same view as they would compete for attention; this makes it harder for users to choose the right path.
- Don't use a danger status just to draw attention to an action; reserve it for destructive or high-risk actions so users learn to trust the color semantics.
- Don't hide important or ambiguous actions behind icon-only buttons; if the meaning isn't obvious from the icon, add a label.
- Don't rely solely on color or subtle visual differences to express priority or state; use label wording, position, and appearance (solid/outline/text) to support the hierarchy.

</df-md-donts>
</df-md-col-2>

# Related components and patterns: when to use which?

The Button component is often used alongside other action and navigation components:

<div class="row row-cols-1 row-cols-sm-2 row-cols-xxl-3 g-6 mb-6">
<df-md-card link="/components/dropdown"></df-md-card>
<df-md-card link="/components/link"></df-md-card>
</div>
