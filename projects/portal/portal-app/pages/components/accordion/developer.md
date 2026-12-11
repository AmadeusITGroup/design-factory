---
order: 2
---

# Basic Usage

Use `df-accordion` with `df-accordion-item` elements. Each item takes a title and body via `ng-template` directives.
Set `[expanded]="true"` to expand an item by default. Use `[disabled]="true"` to prevent interaction.

<df-demo-accordion-basic-wrapped layout="compact"></df-demo-accordion-basic-wrapped>

# Single Panel Open

Use the `closeOthers` input to allow only one panel to be open at any given time.

<df-demo-accordion-close-others-wrapped layout="compact"></df-demo-accordion-close-others-wrapped>

# Separator

Use the `separator` input to add a visual divider between the header and body of expanded items.

<df-demo-accordion-separator-wrapped layout="compact"></df-demo-accordion-separator-wrapped>

# Addons & Subtitle

Accordion items support subtitles, numbering panels, and icons. Control the display with `subtitleType` (`none`, `inline`, `block`),
`addon` (`none`, `number`, `icon`), and `arrowPosition` (`start`, `end`). When an addon is present, the arrow is forced to the opposite side.

<df-demo-accordion-addons-subtitle-wrapped layout="compact"></df-demo-accordion-addons-subtitle-wrapped>

# Programmatic Control

Use the accordion's API to control items programmatically. Call `toggle(id)`, `expand(id)`, `collapse(id)`,
`expandAll()`, or `collapseAll()` on the `DfAccordion` instance obtained via a template reference variable.

Each of these methods accepts an optional `animated` boolean argument. When provided, it overrides the
accordion's `[animated]` setting for that single call: for example `expand(id, false)` expands an item without
animation even on an animated accordion, and `collapse(id, true)` animates the collapse even when `[animated]` is
`false`.

<df-demo-accordion-programmatic-control-wrapped layout="compact"></df-demo-accordion-programmatic-control-wrapped>

# Interactive

Use `df-accordion-item-interactive` to place an interactive element (a button or a toggle) inside the accordion header,
next to the expand/collapse arrow. Define the element via the `dfAccordionItemInteractiveSection` template.

<df-demo-accordion-interactive-wrapped layout="compact"></df-demo-accordion-interactive-wrapped>

# Interactive with Addons & Subtitle

Combine the interactive variant with subtitles, icons, and numbers. The same addon and arrow constraints apply:
when an addon is present, the arrow is forced to the opposite side.

<df-demo-accordion-interactive-addons-subtitle-wrapped layout="compact"></df-demo-accordion-interactive-addons-subtitle-wrapped>

# Selectable

Use `df-accordion-selectable` with `df-accordion-item-selectable` for a radio-group pattern where expanding an item
selects it. Each item carries a `value` emitted to the form control. Only one item can be open at a time.

<df-md-alert type="warning" title="Do not set the initial selection through form and item expanded">

Do not set the initial selection in two ways at once. When binding a field with `[formField]`, set the initial
selection through the field's value, not with `[expanded]` on an item. If both are used and disagree, the field value
wins and the `[expanded]` item is collapsed; if the field value is empty, a `[expanded]` item appears expanded but the
form value stays empty. Use `[formField]` **or** `[expanded]`, not both.

</df-md-alert>

<df-demo-accordion-selectable-wrapped layout="compact"></df-demo-accordion-selectable-wrapped>

# Selectable Extended

Selectable items can be customized with badges in the title and a subsection below the header for extra details.
Use the `dfAccordionItemSelectableSubsection` template to render additional content alongside the radio input.
Each item body is rendered via `NgComponentOutlet` to allow fully dynamic content.

<df-md-alert type="warning"  title="Do not set the initial selection through form and item expanded">

Do not set the initial selection in two ways at once. When binding a field with `[formField]`, set the initial
selection through the field's value, not with `[expanded]` on an item. If both are used and disagree, the field value
wins and the `[expanded]` item is collapsed; if the field value is empty, a `[expanded]` item appears expanded but the
form value stays empty. Use `[formField]` **or** `[expanded]`, not both.

</df-md-alert>

<df-demo-accordion-selectable-extended-wrapped layout="compact"></df-demo-accordion-selectable-extended-wrapped>
