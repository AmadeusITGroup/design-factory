---
order: 1
---

# Anatomy

<df-md-img containmode url="/assets/img/components/alert/guidelines/anatomy_light.webp" darkurl="/assets/img/components/alert/guidelines/anatomy_dark.webp" alt="Anatomy of the alert" widthpx="1690" heightpx="554" widthpct="100"></df-md-img>

Icon **(1)** indicates status through shape and color. Title **(2)** summarises the message in one short sentence. Dismiss **(3)** is optional, it allows the user to close the Alert when appropriate. It can be set as self closing and disappears after 5 seconds. You don't need to have the dismiss button to have the self closing. Description **(4)** is here to complete the message alert if it needs a bit more details, but keep it short.

Alerts come in five severity levels:

- **Information:** Neutral contextual message.
- **Success:** Positive result or confirmation.
- **Warning:** A potential issue requiring attention.
- **Error:** A serious problem that may block user progress.
- **Tip:** Used to give a tip to the user.

# Main variants: Do/Don't

The Alert has 3 main variants depending on the placement and the informations provided. Dismiss button is optional in any case. Alert should be placed near the related content or action, however it may be place in a different pre-defined place if needed for concrete use cases.

## Basic

In this case the Alert can be placed in a lot of places but should be placed near the related content or action.

<df-md-img containmode url="/assets/img/components/alert/guidelines/basic_alert_light.webp" darkurl="/assets/img/components/alert/guidelines/basic_alert_dark.webp" alt="Basic alert" widthpx="1690" heightpx="368" widthpct="100"></df-md-img>

<df-md-col-2>
<df-md-dos>

- Keep text aligned to the left.
- Use this variant close to the related content.
- Group same-type alerts when possible.

</df-md-dos>
<df-md-donts>

- Do not overuse alerts on a page.
- Do not use an alert for destructive confirmations. Use a modal instead.
- Do not display alerts unrelated to the current user goal.

</df-md-donts>
</df-md-col-2>

## Collapsible

Working like the basic alert but has the option to have a show more/show less button on the top right. It allows to display more informations in the alert.

<df-md-img containmode url="/assets/img/components/alert/guidelines/collapsible_alert_light.webp" darkurl="/assets/img/components/alert/guidelines/collapsible_alert_dark.webp" alt="Collapsible alert" widthpx="1690" heightpx="432" widthpct="100"></df-md-img>

<df-md-col-2>
<df-md-dos>

- Use this variant for short summaries with optional details.
- Use it to group multiple alerts from the same category.

</df-md-dos>
<df-md-donts>

- Do not include complex content inside the collapse.
- Do not exceed three lines per grouped alert message.
- Do not use timed behavior with collapsible alerts.

</df-md-donts>
</df-md-col-2>

## Container

Should be used when it is in a global context, and impacts the whole screen. It spans the entire width of the screen, and is placed on the top of the page beneath the TopNav. The container Alert sticks to the top of the page even when scrolling. In this case the alert is attached to its header.

<df-md-img containmode url="/assets/img/components/alert/guidelines/container_alert_light.webp" darkurl="/assets/img/components/alert/guidelines/container_alert_dark.webp" alt="Container alert" widthpx="1690" heightpx="228" widthpct="100"></df-md-img>

<df-md-col-2>
<df-md-dos>

- Use this variant when the message impacts the full page context.
- Place it under the TopNav.
- Keep it attached to the related page header when applicable.

</df-md-dos>
<df-md-donts>

- Do not use this variant for content-local feedback.

</df-md-donts>
</df-md-col-2>

# Interactions

## Dismissible Alerts

Use a dismiss button when:

- The message is optional or informational.
- The user may want to hide it after reading.

Try to not make Error Alerts dismissible unless the error is fully resolved.

## See more / See less option

When clicking on "See more" the Alert expand to show the rest of the content. When clicking on "See less" the Alert shows only the chosen title.

<df-md-img containmode url="/assets/img/components/alert/guidelines/seemore_seeless_alert_light.webp" darkurl="/assets/img/components/alert/guidelines/seemore_seeless_alert_dark.webp" alt="See more / See less option" widthpx="1690" heightpx="460" widthpct="100"></df-md-img>

# Responsive behaviour

There is no special responsive behaviour for this component beside the "Container" variant. It should still take take the entire width of the screen, and is placed on the top of the page beneath the TopNav.

# Content/UX writing guidelines

Be clear, concise, and actionable as Alert messages must convey essential information quickly and tell the user what happened and what they can do next (if anything). Always start with the key point.

Match the message to the severity level as each severity level should express an appropriate tone:

- **Information and Tip:** neutral, factual.
- **Success:** positive, reassuring.
- **Warning:** cautious but calm.
- **Error:** direct and urgent, without creating panic.

Avoid exaggeration. Let the component's color and icon do part of the work. Keep in mind that the component already expresses the severity visually. Don't write "Error:" or "Warning:" in the message.

Use one or two sentences maximum. Alerts are not documentation or long explanations.

<df-demo-alert-ux-guidelines />
