---
order: 4
---

# Keyboard navigation

## Keyboard focus

All Scrollspy rows must be reachable by keyboard. The **Tab key** moves focus through the rows in natural document order. Each focusable row must display a visible focus indicator that meets WCAG 2.2 AA contrast requirements. Focus must not be trapped or unexpectedly lost after activation.

<df-md-img containmode url="/assets/img/components/scrollspy/accessibility/keyboard_light.webp" darkurl="/assets/img/components/scrollspy/accessibility/keyboard_dark.webp" alt="Keyboard focus in the Scrollspy" widthpx="528" heightpx="616" widthpct="100"></df-md-img>

## Keyboard activation

Pressing **Enter** activates the focused Scrollspy row and scrolls the page to the corresponding section. The Scrollspy functions as an in-page navigation landmark, not a menu.

# Active section indication

The active section is identified using `aria-current="location"` on the Scrollspy row that corresponds to the section currently visible in the viewport. This attribute informs assistive technologies which section the user is viewing, without relying solely on visual cues.
