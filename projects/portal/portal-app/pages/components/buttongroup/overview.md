---
order: 0
---

# General usage

<df-md-img containmode url="assets/img/components/buttongroup/overview/general_usage_light.webp" darkurl="assets/img/components/buttongroup/overview/general_usage_dark.webp" alt="Button Group general usage" widthpx="1230" heightpx="200" widthpct="100"></df-md-img>

Button groups **consolidate related actions or options into a single connected control**, reducing visual noise when multiple buttons belong to the same context. Use them when actions share the same scope, weight, or decision space, not to bundle unrelated buttons together.

<df-md-col-2>
<df-md-dos>

- Use a button group when the actions or options are **contextually related** and operate on the same object or dataset; standalone buttons are better for independent actions.
- Keep labels concise and parallel across all buttons in the group; if labels vary dramatically in length, consider a dropdown or a different layout instead.
- **Maintain consistent sizing across all buttons** in the same group; mixing sizes within a group creates uneven rhythm and breaks the connected appearance.

</df-md-dos>
<df-md-donts>

- Don’t group **more than five or six buttons horizontally**; beyond this, the group becomes hard to scan and a dropdown or segmented control is more appropriate.
- Don’t **mix configurations within a group** — avoid having some buttons behave as toggle selections while others trigger immediate actions.
- Don’t use a button group as a **substitute for a tab bar or navigation**; button groups are for actions and selections, not for switching page-level views.
- Don’t apply different status colors across buttons in the same group; it implies unequal weight and undermines the group’s visual coherence.

</df-md-donts>
</df-md-col-2>

# Related components and patterns: when to use which?

The Button Group component is often used alongside or as an alternative to:

<div class="row row-cols-1 row-cols-sm-2 row-cols-xxl-3 g-6 mb-6">
<df-md-card link="/components/dropdown"></df-md-card>
<df-md-card link="/components/tabset"></df-md-card>
</div>
