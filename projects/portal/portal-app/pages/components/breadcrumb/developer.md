---
order: 2
---

# Basic Usage

Use `<df-breadcrumb>` as the navigation container with `<df-breadcrumb-item>` elements inside.
Add an `<a dfBreadcrumbLink>` to every navigable item — the last item is the current page and needs no anchor.

<df-demo-breadcrumb-basic-wrapped layout="compact"></df-demo-breadcrumb-basic-wrapped>

<df-md-alert type="warning" title="aria-label is required">

`<df-breadcrumb>` carries `role="navigation"`. The `aria-label` attribute is required to give the landmark an
accessible name and distinguish it from other navigation regions on the page.

</df-md-alert>

# Items with Icons

Add a `<df-icon>` before the label text inside `<df-breadcrumb-item>`. `<df-icon>` automatically sets
`aria-hidden="true"` so screen readers skip the decorative glyph.

<df-demo-breadcrumb-icons-wrapped layout="compact"></df-demo-breadcrumb-icons-wrapped>

# Responsive Behavior

On viewports at or below 576 px, CSS automatically hides all items except the last two (the immediate parent
and the current page). No Angular input or class is required — the truncation is handled entirely by the
component's built-in stylesheet.
