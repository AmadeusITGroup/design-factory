---
order: 0
---

# General usage

<df-md-img containmode url="/assets/img/components/popover/overview/generalusage_light_2x.webp" darkurl="/assets/img/components/popover/overview/generalusage_dark_2x.webp" alt="A Popover displaying a list of airline options" widthpx="792" heightpx="618" widthpct="100"></df-md-img>

**Popovers present supplementary information or actions** associated with an interface element. They are used to provide additional context, details, guidance, or supporting content while preserving the user's current context. Popovers appear on demand and remain visually connected to their trigger.

<df-md-col-2>
<df-md-dos>

- Use a Popover for **focused contextual information**. Keep it anchored to the element it explains.
- **Reveal supplementary details on demand** without disrupting the user's current task or navigation flow.
- **Provide additional context, guidance, or clarification** when the information is relevant to a specific interface element.
- **Keep content concise** and leave detailed instructions, extensive content, or complex workflows in the page.
- **Maintain a clear relationship between the trigger and the content** so users understand why the Popover appears.

</df-md-dos>
<df-md-donts>

- Don't use a Popover for a **blocking decision** (use Modal instead).
- Don't **hide essential information** in a Popover.
- Don't use a Popover for a **menu of related actions**.
- Don't **nest a popover inside another popover**.

</df-md-donts>
</df-md-col-2>

# Related components and patterns: when to use which?

A **Popover** reveals contextual detail beside its trigger while keeping the surrounding page available.
Unlike **Tooltip**, which provides a **short, non-interactive hint**, a **Popover** accommodates a longer explanation of a specific item.
Like **Popover**, **Dropdown** is a container that shows its content upon trigger and appears on top of the page without needing a backdrop. But on the other hand, it exposes a **menu of related actions** rather than explanatory content.
**Modal** provides a **blocking dialog** for a focused task or decision, whereas a **Popover** keeps information tied to the current context.

<div class="row row-cols-1 row-cols-sm-2 row-cols-xxl-3 g-6 mb-6">
<df-md-card link="/components/tooltip/overview">

Brief, non-interactive help revealed from a related control.

</df-md-card>
<df-md-card link="/components/dropdown/overview">

A triggered menu for choosing among related actions.

</df-md-card>
<df-md-card link="/components/modal/overview">

A blocking dialog for a focused task or decision.

</df-md-card>
</div>
