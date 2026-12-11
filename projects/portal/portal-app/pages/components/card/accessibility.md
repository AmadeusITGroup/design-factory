---
order: 4
---

# Keyboard interaction and focus

**Built-in:**

- Interactive Cards must be operable using a keyboard (WCAG 2.1.1 Keyboard).
- Interactive Cards must provide a visible focus indicator when they receive keyboard focus (WCAG 2.4.7 Focus Visible).

**Your responsibility:**

- Treat button, radio and checkbox cards as a single interaction. Do not place independent links, buttons or other controls inside them; use a static card for multiple actions.
- Arrange cards so keyboard users can move through them in a predictable order. Let the built-in button, radio or checkbox receive focus and handle keyboard input; do not make the surrounding card container separately focusable.
- When a card opens a dialog or another temporary interface, manage focus on opening and restore it appropriately on closing.

# Structure and Semantics

**Built-in:**

- Radio and Checkbox variants use appropriate selection controls that expose their role and state to assistive technologies (WCAG 4.1.2 Name, Role, Value).
- Selection state changes must be communicated programmatically (WCAG 4.1.2 Name, Role, Value).

**Your responsibility:**

- Use meaningful headings and labels to help users understand the Card's purpose.
- Keep related content grouped together within the same Card.

# Selection Controls (Radio & Checkbox Variants)

**Built-in:**

- Radio Cards communicate a single-selection pattern.
- Checkbox Cards communicate a multi-selection pattern.
- Selection state must be exposed to assistive technologies (WCAG 4.1.2 Name, Role, Value).
- Selection controls must remain keyboard operable (WCAG 2.1.1 Keyboard).

**Your responsibility:**

- Give every option a clear, visible label explaining what users are selecting. The card header provides its accessible name. Without a header, explicitly associate visible label text using aria-labelledby, or provide aria-label; body text alone does not name the option.
- Give each selection group a meaningful label. The group label does not replace individual option labels.
- Use the caption for supporting information that helps users distinguish options.

# Images and Alternative Content

**Your responsibility:**

- Provide meaningful alternative text for informative images (WCAG 1.1.1 Non-text Content).
- Hide decorative images from assistive technologies when they do not convey information (WCAG 1.1.1 Non-text Content).
- Do not include important information only within an image.
