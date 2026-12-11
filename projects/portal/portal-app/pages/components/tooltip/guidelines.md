---
order: 1
---

# Anatomy

<df-md-img containmode url="./assets/img/components/tooltip/guidelines/anatomy-light.webp" darkurl="./assets/img/components/tooltip/guidelines/anatomy-dark.webp" alt="Tooltip anatomy" widthpx="2288" heightpx="440" widthpct="100"></df-md-img>
<df-md-caption>Anatomy full configuration</df-md-caption>

- Tooltip container **(1)** is the floating surface that displays the text.
- Text content **(2)** is the plain text only, providing short contextual information.
- Trigger element **(3)** is the element that activates the tooltip (icon, button, text, etc.).

# Main variants: Do's and Don'ts

## Standard tooltip (default)

This is the default and recommended tooltip variant across the product.

## Default behaviour

- Tooltip is displayed **above the trigger**, at a distance of 4px.
- Tooltip container is **center‑aligned** with the trigger
- Placement automatically adapts to avoid being rendered outside the viewport

## Maximum width

The tooltip container must not exceed **320px** in width. When the content is longer than the available space, the text **wraps automatically onto multiple lines**.

<df-md-img containmode url="./assets/img/components/tooltip/guidelines/max-width-light.webp" darkurl="./assets/img/components/tooltip/guidelines/max-width-dark.webp" alt="Tooltip maximum width" widthpx="2228" heightpx="488" widthpct="100"></df-md-img>

<df-md-col-2>
<df-md-dos>

- Keep the tooltips compact and easy to scan
- Keep text to **one short sentence** whenever possible
- Allow the system to handle placement automatically
- Allow text to wrap naturally within the container

</df-md-dos>
<df-md-donts>

- Don’t manually force placement unless strictly necessary
- Don’t create tooltips wider than 320px.
- Don’t truncate text or rely on horizontal scrolling.
- Don’t obscure the trigger element

</df-md-donts>
</df-md-col-2>

# Other variants: Do's and Don'ts

Placement of the tooltip is automatic. It will try to be placed in the default placement, and if it is not possible (tooltip doesn’t fit within the screen), it will try the alternative placement shown below in order.

In special cases, a specific variant can be forced but the use of such enforcement is not recommended (e.g. it could be forced to show tooltips of the SideNav on the side instead of the default above)

<df-md-col-2>
<df-md-dos>

- Rely on automatic placement to prevent screen overflow
- Ensure tooltips remain fully visible within the viewport

</df-md-dos>
<df-md-donts>

- Don’t disable adaptive placement
- Don’t allow tooltips to be clipped by the viewport

</df-md-donts>
</df-md-col-2>

## Tooltip above (default and other variants)

<df-md-img containmode url="./assets/img/components/tooltip/guidelines/tooltip-top-light.webp" darkurl="./assets/img/components/tooltip/guidelines/tooltip-top-dark.webp" alt="Tooltip top placement" widthpx="2228" heightpx="728" widthpct="100"></df-md-img>

1. top (default): tooltip is placed above the trigger, with the tooltip container center aligned with the trigger.
2. top-start: tooltip is placed above the trigger, with the tooltip container left aligned, on left-to-right UI (on right-to-left, alignment is on the right).
3. top-end: tooltip is placed above the trigger, with the tooltip container right aligned, on left-to-right UI (on right-to-left, alignment is on the left).

## Tooltip below

<df-md-img containmode url="./assets/img/components/tooltip/guidelines/tooltip-bottom-light.webp" darkurl="./assets/img/components/tooltip/guidelines/tooltip-bottom-dark.webp" alt="Tooltip bottom placement" widthpx="2228" heightpx="728" widthpct="100"></df-md-img>

1. bottom: tooltip is placed below the trigger, with the tooltip container center aligned with the trigger.
2. bottom-start: tooltip is placed below the trigger, with the tooltip container left aligned, on left-to-right UI (on right-to-left, alignment is on the right).
3. bottom-end: tooltip is placed below the trigger, with the tooltip container right aligned, on left-to-right UI (on right-to-left, alignment is on the left).

## Tooltip right

<df-md-img containmode url="./assets/img/components/tooltip/guidelines/tooltip-right-light.webp" darkurl="./assets/img/components/tooltip/guidelines/tooltip-right-dark.webp" alt="Tooltip right placement" widthpx="2228" heightpx="608" widthpct="100"></df-md-img>

1. end: tooltip is placed next to the trigger, on the right (on left-to-right UI), with the tooltip container center aligned with the trigger.
2. end-end: tooltip is placed next to the trigger, on the right (on left-to-right UI), with the tooltip container and the trigger bottom aligned.
3. end-start: tooltip is placed next to the trigger, on the right (on left-to-right UI), with the tooltip container and the trigger top aligned.

## Tooltip left

<df-md-img containmode url="./assets/img/components/tooltip/guidelines/tooltip-left-light.webp" darkurl="./assets/img/components/tooltip/guidelines/tooltip-left-dark.webp" alt="Tooltip left placement" widthpx="2228" heightpx="608" widthpct="100"></df-md-img>

1. start: tooltip is placed next to the trigger, on the left (on left-to-right UI), with the tooltip container center aligned with the trigger.
2. start-end: tooltip is placed next to the trigger, on the left (on left-to-right UI), with the tooltip container and the trigger bottom aligned.
3. start-start: tooltip is placed next to the trigger, on the left (on left-to-right UI), with the tooltip container and the trigger top aligned.

# Interactions

Tooltips are triggered by user interaction with the trigger element:

- **Mouse:**
  - Appears on hover
  - Disappears on mouse leave
- **Keyboard:**
  - Appears when the trigger receives focus
  - Disappears on blur or when pressing Esc
- **Touch:**
  - Appears on long press
  - Disappears when tapping outside

A short delay is applied before displaying the tooltip to avoid accidental activation.

# Responsive behaviour

Consideration to have:

- On **desktop**, tooltips are triggered by hover and focus.
- On **touch devices**, tooltips rely on long‑press interactions.
- Tooltips must never block or interfere with core interactions on small screens.

If information becomes important on mobile, prefer **inline help text** instead.

Regardless of screen size, the tooltip never exceeds 320px in width. On smaller viewports, content continues to wrap vertically to preserve readability.

# Content/UX writing guidelines

Tooltip text must be:

- Plain text only
- Short and easy to scan
- Written in sentence case
- Focused on explaining what or why, not how

<df-md-col-2>
<df-md-dos>

### Good examples

- "Refreshes the data"
- "Only visible to administrators"

</df-md-dos>
<df-md-donts>

### Bad examples

- "Click here to refresh the data"
- "This button allows you to refresh the data displayed on the page"

</df-md-donts>
</df-md-col-2>

<df-demo-alert-ux-guidelines />
