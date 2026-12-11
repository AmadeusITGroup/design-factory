---
order: 0
---

<df-md-alert type="info" title="Badge component split">

The former Badge component has been split into Badge and Tag. Informational (badge) and interactive (tag) use cases now have dedicated components, providing clearer semantics and more predictable behavior.

</df-md-alert>

# General usage

<df-md-img containmode url="assets/img/components/badge/overview/general_usage_light.webp" darkurl="assets/img/components/badge/overview/general_usage_dark.webp" alt="General usage examples for Badge" widthpx="548" heightpx="248" widthpct="100"></df-md-img>

Badges display short, static information next to the object they describe. They are commonly used for workflow status, categorization, counts, or other metadata that benefits from quick visual scanning. The component combines a concise label with an optional leading icon. The Dot variant adds a compact visual indicator while retaining readable text. Badges are purely informational; they do not trigger actions.

<df-md-col-2>
<df-md-dos>

- Use **concise, familiar labels** such as Approved, Pending, or Draft.
- Keep **meaning stable**; use the same wording and semantic status for the same condition across the product.
- Place the badge **near its subject** so it is visually associated with the relevant heading, row, or value it describes.
- Use **semantic status colors** (Success, Warning, Error, Info) that reinforce the meaning of the label.

</df-md-dos>
<df-md-donts>

- Don't **imply an action**. A badge is not a button, filter chip, or menu trigger.
- Don't **rely on color alone**. Always keep a text label, and use an icon only when it reinforces meaning.
- Don't **write sentences**. Move explanations and recovery steps to helper text, supporting text, an Alert, or a Tooltip.
- Don't use the Dot variant for categorization. **Reserve it for dynamic status indicators** such as live, online, or active states.

</df-md-donts>
</df-md-col-2>

# Related components and patterns: when to use which?

**Badge** is the compact, persistent option: a short label that stays visible as metadata alongside content.

- **Tag** is a categorical label that can be used for grouping or filtering; unlike Badge, it may be interactive or removable.
- **Alert** carries a visible title and detail text. It can also prompt a user response directly within the page layout.
- **Toast** reports a temporary outcome; it appears after an event and then auto-dismisses.
- **Tooltip** reveals contextual help only on trigger and carries no persistent visibility.

# Components

<div class="row row-cols-1 row-cols-sm-2 row-cols-xxl-3 g-6 mb-6">
<df-md-card link="/components/alert">Use for persistent information that needs a title, detail text, or a user response within the page layout.</df-md-card>
<df-md-card link="/components/toast">Use for brief confirmation or system feedback that appears temporarily after an action and then dismisses automatically.</df-md-card>
<df-md-card link="/components/tooltip">Use for supplemental explanation revealed on hover from a nearby control, icon, or unfamiliar visual element.</df-md-card>
<df-md-card link="/components/tag">A compact label used to group, identify, or highlight content. Tags provide additional context and help users quickly recognize attributes, statuses, or topics.</df-md-card>
</div>
