---
order: 1
---

# Anatomy

<df-md-img containmode url="assets/img/components/breadcrumb/guidelines/anatomy_light.webp" darkurl="assets/img/components/breadcrumb/guidelines/anatomy_dark.webp" alt="Breadcrumb anatomy" widthpx="952" heightpx="466" widthpct="100"></df-md-img>

Breadcrumb item **(1)**: A navigable link representing a parent level in the hierarchy. Each item allows users to return to that level. Keep labels concise and match the destination page title exactly so users can navigate with confidence.

Separator **(2)**: A visual divider (chevron icon) between breadcrumb items that indicates the hierarchical relationship between levels. The separator is decorative and must not receive keyboard focus.

Current page **(3)**: The last item in the trail, displayed as static text. It represents the user's current location and is not interactive. It must never be a clickable link.

# Main variants: Do/Don't

## Basic

The Basic Breadcrumb is the default configuration for displaying the navigation path. Each level is shown as a text link separated by a chevron, providing a clear and scannable trail back to parent pages.

<df-md-img containmode url="assets/img/components/breadcrumb/guidelines/basic_light.webp" darkurl="assets/img/components/breadcrumb/guidelines/basic_dark.webp" alt="Basic breadcrumb" widthpx="934" heightpx="416" widthpct="100"></df-md-img>

<df-md-col-2>
<df-md-dos>

- Use the Basic Breadcrumb as the default in all contexts where visual simplicity is preferred.
- Apply it consistently across all pages within the same navigation level.
- Ensure the labels exactly match the titles of the pages they link to.

</df-md-dos>
<df-md-donts>

- Don't combine the Basic and With icon variants within the same product without a clear design rationale.
- Don't omit the separator between items.
- Don't truncate breadcrumb labels with ellipsis because truncation removes the navigational meaning.

</df-md-donts>
</df-md-col-2>

## With icon

The With icon variant adds a leading icon to each breadcrumb item. Use it when icons reinforce the meaning of a navigation level, such as a home icon for the root level.

<df-md-img containmode url="assets/img/components/breadcrumb/guidelines/with_icon_light.webp" darkurl="assets/img/components/breadcrumb/guidelines/with_icon_dark.webp" alt="Breadcrumb with icon" widthpx="1154" heightpx="336" widthpct="100"></df-md-img>

<df-md-col-2>
<df-md-dos>

- Use icons only when they add meaningful context to the navigation label.
- Keep the icon style consistent with the rest of the navigation components in the product.
- Prefer simple, universally recognisable icons to aid faster scanning.

</df-md-dos>
<df-md-donts>

- Don't use icons purely for decoration without a clear semantic purpose.
- Don't mix icon styles (outline and filled) within the same breadcrumb trail.
- Don't use icons as a substitute for a clear text label.

</df-md-donts>
</df-md-col-2>

# Size

Like navigation components such as Topnav or Sidenav, the Breadcrumb uses a single size (medium) to ensure a consistent and predictable navigation experience across all products. A single size ensures that breadcrumbs remain recognisable and visually consistent wherever they appear.

<df-md-img containmode url="assets/img/components/breadcrumb/guidelines/size_light.webp" darkurl="assets/img/components/breadcrumb/guidelines/size_dark.webp" alt="Breadcrumb size" widthpx="934" heightpx="176" widthpct="100"></df-md-img>

# Responsive behaviour

On desktop, the Breadcrumb displays the full trail of navigation levels. On smaller screens, the component switches to a mobile layout, showing only the previous level label with a back arrow. This keeps navigation usable without consuming excessive horizontal space.

<df-md-img containmode url="assets/img/components/breadcrumb/guidelines/responsive_behaviour_light.webp" darkurl="assets/img/components/breadcrumb/guidelines/responsive_behaviour_dark.webp" alt="Breadcrumb responsive behaviour" widthpx="552" heightpx="256" widthpct="100"></df-md-img>

# Content/UX writing guidelines

Write breadcrumb labels that match the page titles they link to. Consistency between breadcrumb labels and page headings helps users confirm they are navigating to the correct destination.

Keep labels concise:

- Use the page or section title as the label.
- Avoid abbreviations unless they are universally understood.
- Do not add instructional text such as "Go back to" in the breadcrumb items.

<df-demo-alert-ux-guidelines />
