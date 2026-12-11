---
order: 0
---

# General usage

<df-md-img containmode url="./assets/img/components/tooltip/overview/general-usage-light.webp" darkurl="./assets/img/components/tooltip/overview/general-usage-dark.webp" alt="Tooltip general usage" widthpx="1010" heightpx="328" widthpct="100"></df-md-img>

A **Tooltip** is a small, non‑interactive overlay that displays short, **plain‑text information** when users hover over, focus on, or long‑press an element.

Tooltips are used to **clarify the purpose of a control**, explain an icon, or provide brief contextual hints **without interrupting the user's flow**.

Tooltip content is **always optional** and must not contain information that is required to understand or use the interface.

<df-md-col-2>
<df-md-dos>

- Use tooltips to clarify **icon‑only controls** or ambiguous UI elements
- Keep content **short, concise, and plain text only**
- Trigger tooltips on **hover and keyboard focus**
- Use tooltips as **supporting information**, not primary guidance

</df-md-dos>
<df-md-donts>

- Don’t include rich text, links, or interactive elements
- Don’t use tooltips for long explanations or instructions
- Don’t place critical or mandatory information in a tooltip
- Don’t rely on tooltips as the only way to understand an interface

</df-md-donts>
</df-md-col-2>

# Related components and patterns: when to use which?

## Components

Tooltips are often confused with other informational components:

- **Tooltip**: Use for short, plain‑text hints tied to a specific UI element.
- **Popover**: Use when richer information, structured content, or interactions are required.
- **Toast**: Use for system feedback unrelated to a specific control.

If information must be visible to all users or is essential to task completion, **do not use a tooltip**, instead write it in plain text.

<div class="row row-cols-1 row-cols-sm-2 g-6 mb-6">
<df-md-card link="/components/popover"></df-md-card>
<df-md-card link="/components/toast"></df-md-card>
</div>
