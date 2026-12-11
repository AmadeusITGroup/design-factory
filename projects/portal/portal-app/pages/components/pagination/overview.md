---
order: 0
---

# General usage

<df-md-img containmode url="/assets/img/components/pagination/overview/general_usage_light.webp" darkurl="/assets/img/components/pagination/overview/general_usage_dark.webp" alt="Pagination general usage" widthpx="840" heightpx="200" widthpct="100"></df-md-img>

Use a Pagination when you need to:

- Split a large content into smaller manageable pages.
- Give users positional context within a long sequence of results.
- Reduce initial page load time by limiting the number of items rendered at once.
- Allow direct navigation to a specific page rather than sequential scrolling.

<df-md-col-2>
<df-md-dos>

- Use the Pagination **consistently across all pages** to maintain a predictable layout.
- Always **show the current page number highlighted** so users know where they are.
- Always keep a maximum of 10 list item per page.

</df-md-dos>
<df-md-donts>

- Don't combine with **infinite scroll on the same content set**, it creates conflicting navigation models.
- Don't **hide the previous/next navigation buttons**, they provide essential directional context.

</df-md-donts>
</df-md-col-2>

# Related components and patterns: when to use which?

The **Pagination** splits content across numbered pages, giving users access to any position. Unlike a **Tabset**, which organises distinct content categories side by side, the **Pagination** divides one continuous content into comparable-sized chunks.

A **Table** with built-in sorting and filtering addresses large data scenarios in a single view. You can combine a **Table** with **Pagination** when the dataset is too large for a single render - the **Table** handles display and sorting while **Pagination** manages the page splitting.

**Breadcrumb** tracks the user's hierarchical position within a site structure rather than their position within a content sequence. Choose **Pagination** when users need to jump to arbitrary positions in a long, homogeneous list rather than navigate between site levels.

A **Stepper** guides users through a linear, multi-step process in a fixed sequence. Unlike **Pagination**, which allows free navigation to any page, a **Stepper** enforces a defined order - use it for wizards and forms, not for browsing paginated content.

<div class="row row-cols-1 row-cols-sm-2 row-cols-xxl-2 g-6 mb-6">
<df-md-card link="/components/tabset"></df-md-card>
<df-md-card link="/components/breadcrumb"></df-md-card>
<!-- TODO uncomment once next-gen table is done -->
<!-- <df-md-card link="/components/table"></df-md-card> -->
<!-- TODO uncomment once next-gen stepper is done -->
<!-- <df-md-card link="/components/stepper"></df-md-card> -->
</div>
