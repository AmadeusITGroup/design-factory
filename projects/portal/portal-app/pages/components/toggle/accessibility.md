---
order: 4
---

The Toggle follows WCAG 2.1 AA requirements and behaves like a switch control from an accessibility perspective.

# Keyboard navigation

- **Tab:** Moves focus to the Toggle.
- **Space:** Toggles the state (On <-> Off).

Focus is always visible when navigating with the keyboard, following the same focus principles used across other controls.

# Reading order and screen reader behaviour

For screen readers, the Toggle:

- Is announced as a **switch**.
- Reads the **description label**, followed by the **current state**.
- Announces state changes immediately when toggled.

The reading order ensures users understand:

1. What the setting controls.
2. Whether it is currently on or off.

This behavior aligns with accessibility patterns already applied in other Design Factory components.
