---
order: 0
---

# General usage

<df-md-img containmode url="assets/img/components/modal/overview/generalusage_light.webp" darkurl="assets/img/components/modal/overview/generalusage_dark.webp" alt="Modal component general usage" widthpx="1128" heightpx="776" widthpct="100"></df-md-img>

Use a Modal when you need to:

- Request an explicit user decision before proceeding (confirmation, acknowledgement, form submission).
- Interrupt the current workflow intentionally to ensure critical information is addressed.
- Display content that is self-contained and does not require navigation away from the current page.
- Collect minimal input without navigating to a new page.

<df-md-col-2>
<df-md-dos>

- Use Modals for short, focused interactions that require a clear user decision.
- Always provide a clear and obvious way to dismiss or close the Modal.
- Keep the content inside a Modal concise and directly related to the triggering action.

</df-md-dos>
<df-md-donts>

- Don’t use a Modal for content that is not critical or does not require an explicit user response — use an Alert, Toast, or Popover instead.
- Don’t stack multiple Modals on top of each other.
- Don’t use Modals for complex workflows requiring multiple steps; use a dedicated page instead.

</df-md-donts>
</df-md-col-2>

# Related components and patterns: when to use which?

The Modal is used to capture an explicit user response before the application can proceed. Unlike a Toast or an Alert, which display non-blocking messages that do not interrupt the workflow, a Modal fully disables surrounding content and forces the user to act. A Popover is non-blocking and anchored to a specific element, making it appropriate for contextual information or lightweight input. A Drawer is better suited for tasks requiring more space or a secondary workflow without a full page interruption.

<div class="row row-cols-1 row-cols-sm-2 g-6 mb-6">
<df-md-card link="/components/alert"></df-md-card>
<df-md-card link="/components/toast"></df-md-card>
<df-md-card link="/components/drawer"></df-md-card>
<df-md-card link="/components/popover"></df-md-card>
<div>

</div>
</div>
