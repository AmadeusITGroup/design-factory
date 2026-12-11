---
order: 4
---

# Keyboard navigation

- Tooltips appear when the trigger element receives keyboard focus
- Tooltips themselves are not focusable
- Pressing Esc dismisses the tooltip
- Keyboard navigation is never trapped by the tooltip

# Headings hierarchy and headings tags

- Tooltip content is announced by screen readers when the trigger receives focus
- Screen readers read the trigger first, followed by the tooltip content

Tooltips must not contain information required to understand or operate the interface.

# Accessibility labels and annotations

The tooltip text is associated with the trigger using aria-describedby.
