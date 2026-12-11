---
order: 4
---

# Target size

## Standalone links

According to WCAG 2.2 Success Criterion 2.5.8 – Target Size (Minimum), **interactive targets should provide a minimum target size of 24 × 24 CSS pixels, or sufficient spacing from adjacent interactive elements to prevent accidental activation.** This requirement helps improve usability for people using touch interfaces and users with limited dexterity.

When multiple links or interactive elements are displayed together, ensure adequate spacing between targets so that users can easily select the intended element without unintentionally activating a neighbouring one.

**Links embedded within the flow of a paragraph or running text are exempted from this requirement.** In these situations, increasing the target size could negatively impact readability, text flow, and the overall presentation of the content. The applicability of this exception should be evaluated based on the context and structure of the content.

# Keyboard navigation

## Keyboard focus

All Link must be reachable by keyboard. **Tab** key moves focus to the link in the natural document order. The link must display a visible focus indicator that meets WCAG 2.2 AA contrast requirements. Focus must not be trapped or unexpectedly lost after activation.

## Keyboard activation

Pressing **Enter** activates the focused link. If the link opens an external URL, the browser handles it natively and no additional keyboard affordance is needed. If the link opens an overlay or modal, ensure focus moves into that surface and returns to the link on dismissal.

# Visited state

Never suppress the visited state. It provides critical navigation context for users with cognitive impairments or short-term memory difficulties, showing which destinations have already been explored.
