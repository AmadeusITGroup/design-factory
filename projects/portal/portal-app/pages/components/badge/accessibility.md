---
order: 4
---

<df-md-alert type="info" title="Badge component split">

The former Badge component has been split into Badge and Tag. Informational (badge) and interactive (tag) use cases now have dedicated components, providing clearer semantics and more predictable behavior.

</df-md-alert>

# ARIA role

A static badge is ordinary text content. It does not require an interactive role, accessible name override, or focusability.

# Keyboard navigation

A static badge does not enter the Tab sequence, has no activation key, and does not trap focus.

# Focus and reading order

Keep the badge in the same order in the code as on screen. Screen readers follow the code order, not the visual order.

# Announcements for dynamic content

If a badge's status changes while the page is open (for example, from Pending to Approved), screen readers don't announce it automatically. When users need to know about the change, add role="status" to the badge so the new label is read out. If several badges change at once, announce a single summary instead, with a live region or a Toast.
