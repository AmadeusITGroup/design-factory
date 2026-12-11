---
order: 2
---

# Basic Usage

Add the `dfTooltip` directive to a focusable element and pass the tooltip content as its value.

<df-demo-tooltip-basic-wrapped layout="compact"></df-demo-tooltip-basic-wrapped>

# Sizes

Use the `dfTooltipSize` input to adjust the tooltip size. Supported values are `'sm'`, `'md'` (default) and `'lg'`.

<df-demo-tooltip-sizes-wrapped layout="compact"></df-demo-tooltip-sizes-wrapped>

# Placements

It is recommended to use the default auto-placement behavior. This ensures that the tooltip is always visible and doesn't get cut off.
If you need to specify preferred placements, use the `dfTooltipPlacement` input to control where the tooltip appears relative to its reference element.
Pass either a space-separated list or an array of placements, ordered by preference. The first placement that fits the viewport will be used.

Prefer the `'auto'`, `'vertical'` and `'horizontal'` shortcuts so the positioning system can automatically adapt to the available
space. The `'start'` and `'end'` placements are direction-aware and automatically flip for right-to-left layouts.

<df-demo-tooltip-placements-wrapped layout="compact"></df-demo-tooltip-placements-wrapped>

# Overflow

Use the `dfOverflowTooltip` component to show an icon with a tooltip when the element's text overflows.

<df-demo-tooltip-overflow-wrapped layout="compact"></df-demo-tooltip-overflow-wrapped>
