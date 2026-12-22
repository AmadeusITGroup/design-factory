---
order: 0
---

# General usage

<df-md-img containmode url="assets/img/components/dropdown/overview/general_usage_light.webp" darkurl="assets/img/components/dropdown/overview/general_usage_dark.webp" alt="Overview of the Dropdown component" widthpx="1728" heightpx="264" widthpct="100"></df-md-img>

The Dropdown is **an action component that reveals a concise set of related actions** without exposing them permanently in the interface. It relies on a trigger button that opens a contextual menu containing secondary or complementary actions, helping keep the layout clean while still providing access to relevant options.

<df-md-col-2>
<df-md-dos>

- Use Dropdowns only **for actions that belong to the same functional group**.
- Use Dropdowns **to reduce visual noise** when secondary actions don't need constant visibility.
- **Keep Dropdown menus short and ordered logically** (frequency, alphabetical order…).

</df-md-dos>
<df-md-donts>

- **Don't use Dropdowns for choosing values**. You can use the [Select](/components/select) component instead.
- **Don't hide essential or high-priority actions** inside a Dropdown.
- **Don't use Dropdowns for filtering or sorting** content.
- **Don't overload Dropdowns menus** with long or complex lists.

</df-md-donts>
</df-md-col-2>

# Related components and patterns: when to use which?

The Dropdown is used to expose a small set of related actions that are secondary to the current context and do not need to be visible at all times. Unlike a **Button**, which represents a single, immediate call to action, or a **Button group**, which displays several related actions side by side and keeps them always visible, a Dropdown helps reduce visual clutter by revealing actions only when needed. A **Select** component, on the other hand, is used for choosing a value within a form or a selection workflow and directly affects data or state, not actions.

<div class="row row-cols-1 row-cols-sm-2 row-cols-xxl-3 g-6 mb-6">
<df-md-card link="/components/button"></df-md-card>
<df-md-card link="/components/buttongroup"></df-md-card>
<df-md-card link="/components/select"></df-md-card>
<div>

</div>
</div>
