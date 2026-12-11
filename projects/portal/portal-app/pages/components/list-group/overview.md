---
order: 0
---

## General usage

<df-md-img containmode url="/assets/img/components/list-group/overview/generalusage_light.webp" darkurl="/assets/img/components/list-group/overview/generalusage_dark.webp" alt="List group general usage" widthpx="728" heightpx="462" widthpct="100"></df-md-img>

List group organizes related content into a vertical, structured collection of rows. It provides a consistent way to present information, entities, and actions while supporting a variety of content types, including text, icons, avatars, badges, and metadata. Depending on the use case, list groups can serve either informational purposes or support user interaction, such as selection and item-level actions.

<df-md-col-2>
<df-md-dos>

- Ensure _interaction patterns are consistent throughout the list_, especially when items support selection or actions.
- _Order items_ in a way that supports the user's task, such as _by relevance, status, date, or alphabetically_.
- Use it when items share a _consistent layout and information hierarchy_.
- Use it for collections where _labels are the primary piece of information_.

</df-md-dos>
<df-md-donts>

- Don't _overwhelm items with secondary details_ that compete with the primary content.
- Don't _include actions that users are unlikely to expect_ in the context of the list.
- Don't _use list group with a collapse_, use an accordion instead.
- Don't _use inline secondary text_. Place supporting information on a separate line instead.
- Don't _use colored list items_. Statuses and _semantic meaning are conveyed using badges_.

</df-md-donts>
</df-md-col-2>

## Related components and patterns: when to use which?

List group presents a collection of related items that users can browse, scan, and optionally interact with. It is commonly used for selection or grouped actions.

- **Table** is designed for comparing structured data across rows and columns. Unlike a list group, it emphasizes relationships between multiple attributes rather than individual items.
- **Accordion** organizes content into expandable sections. Unlike a list group, it prioritizes progressive disclosure over presenting all items as a continuous collection.

<div class="row row-cols-1 row-cols-sm-2 row-cols-xxl-3 g-6 mb-6">
<!-- TODO uncomment once next-gen table is done -->
<!-- <df-md-card link="/components/table">Designed for comparing structured data across rows and columns</df-md-card> -->
<df-md-card link="/components/accordion">Organizes content into expandable sections</df-md-card>
</div>
