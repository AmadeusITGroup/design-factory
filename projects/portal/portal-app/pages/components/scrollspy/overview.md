---
order: 0
---

# General usage

<df-md-img containmode url="/assets/img/components/scrollspy/overview/general_usage_light.webp" darkurl="/assets/img/components/scrollspy/overview/general_usage_dark.webp" alt="Scrollspy displayed alongside long-form content" widthpx="528" heightpx="616" widthpct="100"></df-md-img>

The Scrollspy component is used for in-page navigation within long-form content. It displays a vertical list of section links and automatically highlights the one corresponding to the section currently visible in the viewport.

<df-md-col-2>
<df-md-dos>

- Use the Scrollspy **to help users navigate long pages** with multiple distinct sections.
- Place the Scrollspy **alongside the main content area**.
- Ensure each Scrollspy label matches the heading of the section it links to.

</df-md-dos>
<df-md-donts>

- Don't use the Scrollspy as the navigation between different pages. It is designed for in-page navigation only.
- Avoid displaying a Scrollspy on short pages where all content is visible without scrolling.

</df-md-donts>
</df-md-col-2>

# Related components and patterns: when to use which?

## Components

Unlike primary navigation components (Sidenav, Topnav), a Scrollspy does not navigate between pages but it helps users move within a single page and understand their position in a long document.

<div class="row row-cols-1 row-cols-sm-2 g-6 mb-6">
<df-md-card link="/components/breadcrumb"></df-md-card>
<!-- TODO uncomment once next-gen footer is done -->
<!-- <df-md-card link="/components/footer"></df-md-card> -->
<df-md-card link="/components/link"></df-md-card>
<df-md-card link="/components/sidenav"></df-md-card>
<df-md-card link="/components/topnav"></df-md-card>
</div>

## Patterns

The Scrollspy component is part of the Navigation pattern and should be used alongside other components that help users understand where they are within a page.

<div class="row row-cols-1 row-cols-sm-2 g-6 mb-6">
<df-md-card link="/patterns/navigation-pattern"></df-md-card>
</div>
