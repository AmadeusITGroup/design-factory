---
order: 4
---

# Correct ARIA role

Use the appropriate role depending on the severity:

- **Information, Tip & Success:** `role="status"`. Announces changes politely, without interrupting screen reader focus.
- **Warning & Error:** `role="alert"`. Announces immediately and with higher priority.

Avoid adding `aria-live` unless you need a specific announcement behavior.

# Announcements for dynamic alerts

When Alerts appear after a user action or via system feedback:

- Ensure the Alert is inserted into the DOM at the moment it becomes relevant, this triggers screen reader announcement.
- Avoid showing Alerts that are visually hidden and later revealed; screen readers may miss them.
- Do not use timers or automatic removal for critical content. The timer should start once the user is done reading it.

<df-md-alert type="info" title="How screen readers announce alerts">

DOM (Document Object Model) is the internal structure of the web page that the browser builds from HTML. When an element (like an Alert) is inserted into the DOM dynamically, assistive technologies such as screen readers detect it and announce it automatically. This is why Alerts triggered by user actions must be created and added programmatically at the moment they become relevant, not just shown/hidden.

</df-md-alert>

# Keyboard navigation

## First focus

<df-md-img containmode url="assets/img/components/alert/accessibility/focus_alert_light.webp" darkurl="assets/img/components/alert/accessibility/focus_alert_dark.webp" alt="Focus on alert" widthpx="1690" heightpx="396" widthpct="100"></df-md-img>

The first focusable element should be "See more" when available, or the "Close" button if present. It should have an accessible name (`aria-label="Dismiss"` or "Close alert") and be operable with Enter and Space.

## Focus management

Do not force focus onto an Alert unless:

- It is critical.
- It directly blocks user progress.
- The user cannot continue without reading it.

For all other Alerts, do not steal focus from user controls.
