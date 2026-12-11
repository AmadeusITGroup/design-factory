---
order: 0
---

<df-md-alert type="info" title="Badge component split">

The former Badge component has been split into Badge and Tag. Informational (badge) and interactive (tag) use cases now have dedicated components, providing clearer semantics and more predictable behavior.

</df-md-alert>

# General usage

<df-md-img containmode url="/assets/img/components/tag/general_usage_light_2x.webp" darkurl="/assets/img/components/tag/general_usage_dark_2x.webp" alt="Outline and soft tags with labels, optional icons, and remove buttons" widthpx="648" heightpx="244" widthpct="100"></df-md-img>

Tags **represent attributes, categories, or filters** associated with content or data. They help users organize information, discover related content, and understand active filters. Tags can be either actionable or closable, depending on whether users need to trigger an action or remove the tag.

<df-md-col-2>
<df-md-dos>

- **Keep tag labels short and scannable** so users can quickly identify categories, attributes, or filters.
- **Use consistent wording** for the same tag across the product to maintain a predictable filtering and categorization experience.

</df-md-dos>
<df-md-donts>

- Don't use tags for primary actions. **Use buttons if the goal is to trigger an action rather than represent or group metadata.**
- Don't use tags for purely informational status indicators. Use badges when no user interaction or management is expected.

</df-md-donts>
</df-md-col-2>

# Related components and patterns: when to use which?

**Tag** is the option for representing categories, attributes, or filters. Unlike **Badge**, a tag may be interactive, selectable, or removable and is often used to help users organize or refine content.

- **Badge** is a persistent metadata label that communicates status, counts, or other informational attributes. Unlike **Tag**, it is non-interactive and provides read-only information.
- **Checkbox** is used to select options and manage form input. Unlike **Tag**, it represents a form control rather than a label or category.
- **Button** triggers an action. Use it when the primary purpose is to execute a command rather than represent metadata or filtering criteria.

Ask: does the element represent a category, attribute, or filter associated with content, or is the primary purpose to communicate status, collect input, or trigger an action?

## Components

<div class="row row-cols-1 row-cols-sm-2 g-6 mb-6">
<df-md-card link="/components/badge/overview">

Use for non-interactive metadata such as status, counts, or informational attributes.

</df-md-card>
<df-md-card link="/components/button/overview">

Use to trigger an action or execute a command rather than represent metadata or filtering criteria.

</df-md-card>
<df-md-card link="/components/checkbox/overview">

Use to select options and manage binary or multiple-selection form input.

</df-md-card>
</div>
