---
order: 0
---

# General usage

<df-md-img containmode url="assets/img/components/breadcrumb/overview/general_usage_light.webp" darkurl="assets/img/components/breadcrumb/overview/general_usage_dark.webp" alt="Breadcrumb general usage" widthpx="934" heightpx="256" widthpct="100"></df-md-img>

The Breadcrumb component is used for secondary navigation. It shows where the user is within a site or app and gives them a trail of links to navigate back to previous pages. Unlike main navigation menus, which show the full site structure, a Breadcrumb focuses on the path the user has taken and helps them find their way back.

<df-md-col-2>
<df-md-dos>

- Use Breadcrumbs to show the user's current position within a multi-level hierarchy.
- **Place Breadcrumbs at the top of the page**, above the main content and below the primary navigation.
- Each item except the current page should be a navigable link.
- Use Breadcrumbs on pages that are three or more levels deep in the navigation hierarchy.

</df-md-dos>
<df-md-donts>

- Don't use Breadcrumbs as the **primary navigation**. They supplement, not replace, main navigation.
- Don't make the current page a clickable link. The last item should be static text representing the current location.
- Don't add Breadcrumbs on the homepage or top-level sections where hierarchy context has no value.

</df-md-donts>
</df-md-col-2>

# Related components and patterns: when to use which?

## Components

While Sidenav and Topnav allow users to move between sections of a product, Breadcrumbs provide contextual information about the current location within that structure.

<div class="row row-cols-1 row-cols-sm-2 row-cols-xxl-3 g-6 mb-6">
<df-md-card link="/components/sidenav/overview"></df-md-card>
<df-md-card link="/components/topnav/overview"></df-md-card>
</div>

## Patterns

The Breadcrumb component is part of the Navigation pattern family and should be used alongside other components that help users understand where they are, where they can go, and how they can move through the product.

<div class="row row-cols-1 row-cols-sm-2 row-cols-xxl-3 g-6 mb-6">
<df-md-card link="/patterns/navigation-pattern"></df-md-card>
</div>
