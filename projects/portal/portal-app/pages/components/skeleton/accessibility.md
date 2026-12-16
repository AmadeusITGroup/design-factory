---
order: 4
---

# Loading status and semantics

**Built-in:**

- Decorative bars and shapes must be excluded from the reading order. They must not be announced as separate content or controls.

**Your responsibility:**

- The placeholder structure must not replace the accessible context of the content region (WCAG 1.3.1 Info and Relationships, A).
- Communicate a concise region-level status, such as "Loading content." Announce completion when it is useful, without repetitive updates for each shape.
- Make applicable status messages available to assistive technologies without moving focus (WCAG 4.1.3 Status Messages, AA).
- Set aria-busy="true" on the region while it loads and "false" when complete.
- Use role="status" for messages that should be announced without moving focus; aria-busy alone does not announce a loading message.

# Keyboard and focus

**Built-in:**

- Skeleton placeholders must not be clickable, editable, or keyboard-focusable.
- Decorative bars must not show a focus indicator or imply an available action.

**Your responsibility:**

- Keep keyboard focus stable during loading and replacement. Do not automatically move focus into newly loaded content.
- Let actual loaded controls follow a logical keyboard order and remain keyboard-operable (WCAG 2.1.1 Keyboard, A; 2.4.3 Focus Order, A).
