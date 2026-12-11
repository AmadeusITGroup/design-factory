---
order: 2
---

# Basic usage

Use `<df-skeleton>` while content is loading. The default variant represents a line of text; `rows` adds more lines.
Text skeletons follow the font size and line height of their surroundings.
Setting `height` overrides the automatic font-size-based height of each text row.

<df-demo-skeleton-basic-wrapped layout="compact"></df-demo-skeleton-basic-wrapped>

# Shapes and sizes

Choose a `variant` to match the content being replaced. Use `width` and `height` for CSS sizes. For `form-field` and
`button`, `height` also accepts `sm`, `md`, and `lg` to match the corresponding control sizes.

<df-demo-skeleton-shapes-wrapped layout="compact"></df-demo-skeleton-shapes-wrapped>

Skeletons animate by default. Set `[animated]="false"` to disable the animation; it is also disabled when the user
prefers reduced motion.

# Sizes

The `form-field` and `button` variants support the DF sizes `sm`, `md`, and `lg` through the `height` input.
When `height` is omitted, they use `md`.

<df-demo-skeleton-sizes-wrapped layout="compact"></df-demo-skeleton-sizes-wrapped>

# Loading content

Choose when to replace the skeletons with content. Skeletons are decorative and hidden from assistive technologies;
expose the loading state on the surrounding region, for example with `aria-busy`.
This example shows the loaded card alongside its loading state.

<df-demo-skeleton-loading-wrapped layout="compact"></df-demo-skeleton-loading-wrapped>
