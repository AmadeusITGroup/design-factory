---
order: 1
---

# Anatomy

<df-md-img containmode url="assets/img/components/toast/guidelines/anatomy_light.webp" darkurl="assets/img/components/toast/guidelines/anatomy_dark.webp" alt="Anatomy of the toast" widthpx="1020" heightpx="574" widthpct="100"></df-md-img>

- **Icon (1):** indicates status through shape and color.
- **Message (2):** States what happened in clear, concise language. The message should be understandable without additional context.
- **Action (3):** Optional. A directly related, lightweight action that can be completed in one step (e.g. Undo, Retry, View details). Present only when relevant.
- **Close control (4):** Optional. Lets people dismiss the Toast when the message contains an action, requires more reading time, or should remain visible until actively dismissed.

# Status

There are four Toast status types: **Success, Information, Warning, and Danger**. Each status communicates a specific meaning and helps users quickly understand the nature of the notification.

<df-md-img containmode url="assets/img/components/toast/guidelines/status_light.webp" darkurl="assets/img/components/toast/guidelines/status_dark.webp" alt="Toast status" widthpx="570" heightpx="656" widthpct="100"></df-md-img>

# Actions

The action is entirely optional. Add one only when it helps the user immediately respond to the event that triggered the Toast. It must be directly related to that event. Good examples are Undo, Retry, and View details.

<df-md-img containmode url="assets/img/components/toast/guidelines/actions_light.webp" darkurl="assets/img/components/toast/guidelines/actions_dark.webp" alt="Toast actions" widthpx="830" heightpx="512" widthpct="100"></df-md-img>

<df-md-col-2>
<df-md-dos>

- Keep actions **simple and lightweight**, such as Undo, Retry, Refresh, Open, or View details.
- Use a **closable Toast** (close button) when actions are provided.
- Ensure actions are recoverable and non-destructive.

</df-md-dos>
<df-md-donts>

- Don't provide **more than one action** (besides the option to close/dismiss) in a Toast.
- Don't place actions in a self-closing Toast if users cannot access them again after the notification disappears.

</df-md-donts>
</df-md-col-2>

# Dismissal and timing

## Self closing

Self closing is intended for brief notifications that users can read and understand without further interaction, allowing feedback to remain lightweight and unobtrusive.

<df-md-col-2>
<df-md-dos>

- Use self-closing toasts only when the **content can be accessed** in another way.
- Use self-closing for short, informational messages.
- Ensure users have **enough time** to read the message before it disappears.

</df-md-dos>
<df-md-donts>

- Don't auto-close a Toast that contains an action.

</df-md-donts>
</df-md-col-2>

## Close control

A close button gives users the ability to dismiss a notification when it is **no longer relevant**. By putting dismissal in the user's hands, it supports flexibility and helps ensure the notification remains available for as long as needed without interrupting the current task.

<df-md-img containmode url="assets/img/components/toast/guidelines/close_control_light.webp" darkurl="assets/img/components/toast/guidelines/close_control_dark.webp" alt="Toast close control" widthpx="1070" heightpx="656" widthpct="100"></df-md-img>

<df-md-col-2>
<df-md-dos>

- Provide a close button when users may need additional time to read or review the notification.
- Use a close button when a Toast contains an action.

</df-md-dos>
<df-md-donts>

- Don't place critical information in a Toast that users can accidentally dismiss. Use an Alert or Modal instead.

</df-md-donts>
</df-md-col-2>

# Placement and size

Place Toasts consistently where they remain noticeable without covering the task, navigation, or important controls. Keep them visually separate from page content and close to the context when practical.

<df-md-col-2>
<df-md-dos>

- Use a predictable, consistent location throughout the product.
- Ensure the Toast remains visible above surrounding content without blocking essential controls.

</df-md-dos>
<df-md-donts>

- Don't use Toasts as persistent status indicators. Use an Alert instead.

</df-md-donts>
</df-md-col-2>

By default, **Toast should adapt their width to their content**. This keeps notifications compact, readable, and proportional to the information being displayed. However, **when multiple Toasts are grouped within a Toast container (Toaster), the container should apply responsive width constraints** to preserve readability and visual consistency across devices.

<df-md-alert type="info" title="Responsive toast widths">

Design Factory recommendation: Individual Toasts should adapt to their content. When displayed inside a Toaster, apply a maximum width of 25% of the viewport on desktop, 50% on tablet, and 100% on mobile to ensure a consistent and responsive experience.

</df-md-alert>

# Content/UX writing guidelines

Keep toast messages short and specific: one sentence that tells the user what happened, such as "Changes saved" or "Message could not be sent". Use plain language and avoid technical jargon. For actions, use a clear verb label like "Undo" or "Retry", and never rely on a toast alone for critical information that the user must act on.

<df-demo-alert-ux-guidelines />
