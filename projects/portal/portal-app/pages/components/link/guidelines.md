---
order: 1
---

# Anatomy

<df-md-img containmode url="assets/img/components/link/guidelines/anatomy_light.webp" darkurl="assets/img/components/link/guidelines/anatomy_dark.webp" alt="Link anatomy" widthpx="952" heightpx="466" widthpct="100"></df-md-img>

Icon left **(1)**: Optional. Adds semantic context and improves recognisability when the link's purpose benefits from a visual cue.
Label **(2)**: The clickable text that describes the link destination. It must be specific and meaningful when read out of context.
External indicator **(3)**: Appears in the External configuration, signalling the link opens outside the current application.

# Main variants: Do/Don't

## Basic

The Basic Link is the default configuration for internal navigation within the product. It is used to guide users to another page, view, or section while maintaining a continuous experience.

<df-md-img containmode url="assets/img/components/link/guidelines/basic_light.webp" darkurl="assets/img/components/link/guidelines/basic_dark.webp" alt="Basic link" widthpx="1054" heightpx="336" widthpct="100"></df-md-img>

<df-md-col-2>
<df-md-dos>

- Use for internal navigation: Link to another page, module, or section within the same application.
- Ensure the link label clearly describes the destination.

</df-md-dos>
<df-md-donts>

- Do not use the Basic Link when redirecting to another application. Use the External Link variant instead.

</df-md-donts>
</df-md-col-2>

## External

The external link variant is used when a link directs users outside the current product or ecosystem. It appears alongside an icon that visually signals the navigation change, making the context explicit, reducing the risk of unexpected behaviour, and ensuring users remain oriented and in control.

<df-md-img containmode url="assets/img/components/link/guidelines/external_light.webp" darkurl="assets/img/components/link/guidelines/external_dark.webp" alt="External link" widthpx="1214" heightpx="336" widthpct="100"></df-md-img>

<df-md-col-2>
<df-md-dos>

- Use it when the destination is not part of the current application (e.g., external tools, third-party services, documentation platforms).

</df-md-dos>
<df-md-donts>

- Don't use external links without the External configuration otherwise users won't know they're leaving the product.

</df-md-donts>
</df-md-col-2>

# Other variants

## With icon

The With icon configuration adds a leading icon to the link label.

<df-md-img containmode url="assets/img/components/link/guidelines/with_icon_light.webp" darkurl="assets/img/components/link/guidelines/with_icon_dark.webp" alt="Link with icon" widthpx="1230" heightpx="336" widthpct="100"></df-md-img>

<df-md-col-2>
<df-md-dos>

- The icon should always appear on the left, as the right side is reserved for the external icon.
- **Keep icon style consistent** with the rest of the system.
- **Prefer simple, universally recognisable icons** for faster scanning.

</df-md-dos>
<df-md-donts>

- **Don't add icons purely for decoration**, they must add semantic value and highlight content.
- Don't add any icons other than the one on the left.

</df-md-donts>
</df-md-col-2>

## Underlined and not underlined

Underline is not just a style, it is a usability signal. Underlining links is a method to distinguish a link from regular text and ensures accessibility. Links should always be underlined.

<df-md-alert type="info" title="Edge cases">

In specific structured navigation components (such as footer or breadcrumb) the underline is removed in the default state, where layout, spacing, and grouping already provide sufficient affordance.

In these cases, the underline reappears on interaction states to confirm interactivity and support user expectations.

These exceptions remain limited and controlled, and should not be used outside clearly defined structural contexts.

</df-md-alert>

<df-md-img containmode url="assets/img/components/link/guidelines/underlined_light.webp" darkurl="assets/img/components/link/guidelines/underlined_dark.webp" alt="Underlined and not underlined link" widthpx="694" heightpx="288" widthpct="100"></df-md-img>

## Button link

A Button link is conceptually a Link, but visually styled to look like a Button. It behaves exactly like a link (it navigates the user to a new URL), but it is styled with a background color, border, and padding so it looks like a prominent button.

<df-md-img containmode url="assets/img/components/link/guidelines/button_link_light.webp" darkurl="assets/img/components/link/guidelines/button_link_dark.webp" alt="Button link" widthpx="1394" heightpx="354" widthpct="100"></df-md-img>

<df-md-col-2>
<df-md-dos>

- **Use it for Call to actions** (CTAs) and when you want a user to navigate to an **important page**. Styling that link as a button makes it stand out in the visual hierarchy.
- Use the Button Icon link for Social media.

</df-md-dos>
<df-md-donts>

- **Don't overuse them** on a single page.
- **Don't use it to trigger local page behaviors or state changes** (e.g., submitting forms, opening modals, expanding menus). For functional or backend actions, use the Button component instead.

</df-md-donts>
</df-md-col-2>

# States

## Visited

The Visited state appears after the user has followed a link to its destination. It uses a distinct colour to help users track which links they have already explored, reducing cognitive load and accidental revisits.

<df-md-img containmode url="assets/img/components/link/guidelines/visited_light.webp" darkurl="assets/img/components/link/guidelines/visited_dark.webp" alt="Visited link state" widthpx="716" heightpx="168" widthpct="100"></df-md-img>

## When to use Disabled?

<df-md-alert type="warning" title="Important">

Links are designed for navigation and are expected to always be actionable. For this reason, a disabled state is not a standard or recommended pattern.

However, a disabled state may be supported in specific edge cases, where removing or replacing the link would negatively impact the user experience.

</df-md-alert>

<df-md-img containmode url="assets/img/components/link/guidelines/disabled_light.webp" darkurl="assets/img/components/link/guidelines/disabled_dark.webp" alt="Disabled link state" widthpx="772" heightpx="168" widthpct="100"></df-md-img>

# Sizes

By default, a link inherits the size of its container or surrounding text, as it is an inline component. However the Button link can be pushed to use a specific size. When using a size, keep it consistent across your pages.

<df-md-img containmode url="assets/img/components/link/guidelines/sizes_light.webp" darkurl="assets/img/components/link/guidelines/sizes_dark.webp" alt="Link sizes" widthpx="1142" heightpx="454" widthpct="100"></df-md-img>

# Responsive behaviour

Links adapt naturally to their surrounding text flow. In constrained layouts, long link labels wrap to the next line following normal inline text behaviour. There is no special breakpoint behaviour for this component.

# Content/UX writing guidelines

Write link labels that are descriptive and meaningful so users know exactly where a link will take them before clicking. Avoid generic phrases like "click here", "read more", or "here" as these strip context and fail users who rely on screen readers that navigate links out of sequence. Use consistent, purposeful wording for all links:

- Destination links: use the page or section name ("View invoice", "Open settings").
- Action links: start with a clear verb that matches the outcome ("Download report", "Cancel subscription").
- External links: indicate when a link opens in a new tab or navigates outside the product.

<df-demo-alert-ux-guidelines />
