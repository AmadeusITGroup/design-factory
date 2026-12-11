---
order: 4
---

# Keyboard interaction and focus

**Built-in:**

- The Toast must not take focus when it appears, allowing users to remain focused on their current task and preventing unexpected context changes.
- Interactive controls within the Toast must provide a visible focus indicator so keyboard users can identify their current position (WCAG 2.4.7 Focus Visible). Users can activate the focused action or close button using **Enter** or **Space**, and keyboard navigation must remain fully operable (WCAG 2.1.1 Keyboard).
- Focus must never be trapped within the Toast, allowing users to move freely through the interface (WCAG 2.1.2 No Keyboard Trap).

**Your responsibility:**

- Keep keyboard focus on the user's current task when a Toast appears.
- Ensure any action or close control can be reached through the normal tab order (WCAG 2.1.1 Keyboard).
- After a Toast is dismissed, maintain a logical focus order so users can continue their task without losing context (WCAG 2.4.3 Focus Order).

# Accessible content and announcements

**Built-in:**

- Controls must expose a clear name, role, and purpose to assistive technologies, including an accessible label for the close action (for example, Dismiss notification) (WCAG 4.1.2 Name, Role, Value).
- Toast messages should be announced automatically without moving keyboard focus, ensuring users are informed while remaining focused on their current task (WCAG 4.1.3 Status Messages).
- Visual cues such as colour, icons, and text should work together to communicate meaning, and decorative icons must not create redundant announcements. Information should never rely on colour alone (WCAG 1.4.1 Use of Colour).

**Your responsibility:**

- Use clear action labels such as Undo or Retry, consistent with their accessible names.
- Explain outcomes in words, not color alone.

# Reading time and dismissal

**Built-in:**

- Automatic dismissal must support pausing during user interaction, ensuring users have sufficient time to perceive and interact with the notification (WCAG 2.2.1 Timing Adjustable).
- When provided, the close control must allow users to dismiss the Toast manually, giving them control over the notification lifecycle and access to the information for as long as needed.

**Your responsibility:**

- Allow users enough time to read and respond to the notification before it disappears (WCAG 2.2.1 Timing Adjustable). Define and set an appropriate timing.
- Longer or more important messages should remain visible until dismissed when additional reading time may be required.
- If a Toast contains an action and dismisses automatically, users must be able to access that action elsewhere after the Toast disappears; otherwise, keep the Toast visible until it is manually dismissed.
