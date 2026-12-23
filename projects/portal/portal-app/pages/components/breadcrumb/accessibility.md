---
order: 4
---

# Keyboard navigation

## Keyboard focus

All Breadcrumb items must be reachable by keyboard. The **Tab** key moves focus through the items in natural document order. Each focusable item must display a visible focus indicator that meets WCAG 2.2 AA contrast requirements. Focus must not be trapped or unexpectedly lost after activation.

<df-md-img containmode url="assets/img/components/breadcrumb/accessibility/keyboard_light.webp" darkurl="assets/img/components/breadcrumb/accessibility/keyboard_dark.webp" alt="Breadcrumb keyboard focus" widthpx="934" heightpx="176" widthpct="100"></df-md-img>

## Keyboard activation

Pressing **Enter** activates the focused breadcrumb item and navigates to the corresponding page. Standard Tab focus order is the only required interaction; no arrow-key navigation is needed. Breadcrumbs are passive navigation aids, not menu bars, so they do not require the same keyboard patterns as interactive widgets.

# Current page indicator

The current page is identified using `aria-current="page"` on the last breadcrumb item. This attribute informs assistive technologies that the item represents the user's current location within the hierarchy, without requiring a visual-only cue.
