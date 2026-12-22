---
order: 4
---

# Correct ARIA role

Use the correct ARIA roles to ensure assistive technologies understand the Modal structure.

The modal container must include:

- role="dialog" (or role="alertdialog" for critical warnings)
- aria-modal="true" to indicate content behind the Modal is inert
- aria-labelledby="[TITLE ID]" pointing to the Modal title
- aria-describedby="[BODY ID]" (optional but recommended)

The close button must include: aria-label="Close" or equivalent label

# Announcements for dynamic content

When a Modal opens, assistive technologies must announce it clearly.

On open:

- Focus must move into the Modal. An explicitly defined initial focus target takes priority; otherwise, focus moves to the first focusable element.
- The screen reader should announce the dialog role and the Modal title.

On close:

- Focus must return to the element that triggered the Modal.

The Modal uses native modal dialog behaviour. Interactive content behind it cannot receive focus while it is open, so a separate focus trap is not required.

# Keyboard navigation

## First focus

When the Modal opens, focus moves to the element explicitly defined as the initial focus target, when provided. Otherwise, it moves to the first focusable element inside the Modal — typically the close button or the first form field. Never leave focus on the triggering element while the Modal is open.

<df-md-img containmode url="assets/img/components/modal/accessibility/firstfocus_light.webp" darkurl="assets/img/components/modal/accessibility/firstfocus_dark.webp" alt="Modal first focus behavior" widthpx="1128" heightpx="776" widthpct="100"></df-md-img>

## Tab key

- Tab → moves through focusable elements in their DOM order (close button, inputs, action buttons).
- Shift+Tab → moves through focusable elements in reverse DOM order.
- Native modal dialog behaviour prevents focus from moving to interactive content on the page behind the Modal.

<df-md-img containmode url="assets/img/components/modal/accessibility/tabkey_light.webp" darkurl="assets/img/components/modal/accessibility/tabkey_dark.webp" alt="Modal tab key navigation" widthpx="1128" heightpx="1592" widthpct="100"></df-md-img>

## Enter / Space/Escape

- Escape: dismisses the Modal and returns focus to the triggering element when Escape dismissal is enabled.
- Enter or Space on action activates the action.

<df-md-img containmode url="assets/img/components/modal/accessibility/escape_light.webp" darkurl="assets/img/components/modal/accessibility/escape_dark.webp" alt="Modal escape enter and space" widthpx="1128" heightpx="1592" widthpct="100"></df-md-img>

# Reading order

<df-md-img containmode url="assets/img/components/modal/accessibility/readingorder_light.webp" darkurl="assets/img/components/modal/accessibility/readingorder_dark.webp" alt="Modal screen reader order" widthpx="1236" heightpx="866" widthpct="100"></df-md-img>
&nbsp;

Screen readers should read the Modal as: [Dialog role], [Modal title], [accessible description if present]

Inside the Modal, reading order follows the DOM order:

- Modal title (1)
- Close button (2)
- Body content (3)
- Footer actions — secondary first, then primary (4)

# Regions or landmarks

Screen Reader should announce this region as a Dialog. Use role="dialog" and ensure aria-labelledby points to the Modal title node.

# Zoom

For users who zoom up to 300%, ensure the Modal remains fully accessible. The Modal should reflow to a single column and all content and actions must remain visible without horizontal scrolling.
