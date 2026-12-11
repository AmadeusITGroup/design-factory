---
order: 0
---

# General usage

<df-md-img containmode url="/assets/img/components/toast/overview/general_usage_light.webp" darkurl="/assets/img/components/toast/overview/general_usage_dark.webp" alt="Toast general usage" widthpx="1010" heightpx="656" widthpct="100"></df-md-img>

A Toast provides brief, non-intrusive feedback about a recent action or system event. It confirms what happened without interrupting the current task.

<df-md-col-2>
<df-md-dos>

- Use Toasts for **concise feedback**.
- Keep messages short, specific, and connected to the event that triggered them.
- Use the **semantic type** that matches the meaning of the message.

</df-md-dos>
<df-md-donts>

- Don't use Toasts for decisions users must make.
- Don't place **critical instructions** only in a Toast.
- Don't use a Toast for complex or multi-step actions.

</df-md-donts>
</df-md-col-2>

# Related components and patterns

Although **Toast** and **Alert** can all communicate success, information, warning, and error messages, they differ in the level of attention and interaction they require. A **Toast** is a lightweight notification used to provide feedback about a recent action or system event. It informs users without interrupting their workflow and is best suited for temporary, contextual feedback. An **Alert** communicates important information that users should be aware of while interacting with the page, such as recommendations, warnings, or system states that are relevant to their current task. A **Modal** should be used when information requires the user's immediate attention and an explicit action, confirmation, or acknowledgement before they can continue.

<div class="row row-cols-1 row-cols-sm-2 row-cols-xxl-3 g-6 mb-6">
<df-md-card link="/components/alert"></df-md-card>
<df-md-card link="/components/modal"></df-md-card>
</div>
