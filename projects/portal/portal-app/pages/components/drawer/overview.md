---
order: 0
---

# General usage

<df-md-img containmode url="assets/img/components/drawer/overview/generalusage_light.webp" darkurl="assets/img/components/drawer/overview/generalusage_dark.webp" alt="Drawer component general usage" widthpx="1112" heightpx="808" widthpct="100"></df-md-img>

The Drawer component is a sliding panel designed to present contextual or secondary content without disrupting the user's primary workflow. It appears from one edge of the screen and provides a space for tasks such as viewing details, filling in a form, adjusting settings, or applying filters.

<df-md-col-2>
<df-md-dos>

- **Use Drawers for short and focused tasks** that can be completed quickly without requiring a full-page transition.
- Always **provide a clear and predictable way for users to open the Drawer** so they understand what will happen when they interact with the trigger.
- **Include a clear and descriptive title in the header** so users immediately understand the purpose of the Drawer.
- **Keep the main content visible** whenever possible so users do not lose their sense of context while working inside the Drawer.
- **Offer more than one way to dismiss the drawer**, such as a close button, clicking outside the drawer for overlays, using keyboard tab or completing an action that logically ends the task.
- **Preserve the state of the Drawer** when it is used for settings or filters so users do not lose their progress when closing and reopening it.

</df-md-dos>
<df-md-donts>

- **Don't open a Drawer on top of another** because stacking Drawers creates confusion.
- **Don't open a Drawer without an explicit user action** because unexpected behaviour break trust and disrupt the experience.
- **Don't close the Drawer automatically without user intent** because users should always feel in control of the interaction.
- **Don't overload the header or footer with too many actions.**

</df-md-donts>
</df-md-col-2>

# Related components and patterns: when to use which?

## Components

The **Drawer** is related to components that manage content visibility and context. **Cards** often display summarized information, and a **Drawer** can extend that experience by showing more details without leaving the page. **Accordion** and **Collapse** also reveal hidden content, but they do so inline, while a Drawer provides a larger, dedicated space for interaction. Compared to a **Modal**, the **Drawer** without backdrop is less disruptive because it keeps part of the main content visible, making it better for tasks that require maintaining context.

<div class="row row-cols-1 row-cols-sm-2 row-cols-xxl-3 g-6 mb-6">
<df-md-card link="/components/accordion"></df-md-card>
<df-md-card link="/components/collapse"></df-md-card>
<df-md-card link="/components/modal"></df-md-card>
<df-md-card link="/components/toggle"></df-md-card>
<div>

</div>
</div>

## Patterns

The Drawer is an effective container for filtering and sorting because it provides a dedicated space for controls without interrupting the main content.

<div class="row row-cols-1 row-cols-sm-2 row-cols-xxl-3 g-6 mb-6">
<df-md-card link="/patterns/filtering-and-sorting-pattern"></df-md-card>
</div>
