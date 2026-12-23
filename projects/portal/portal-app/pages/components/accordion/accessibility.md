---
order: 4
---

# Correct ARIA role

Use the correct ARIA roles to ensure assistive technologies understand the Accordion structure.

Each header must include:

- `aria-expanded="true|false"` to indicate the state
- `aria-controls="[ID]"` pointing to the associated panel

Each panel must use:

- `role="region"` (optional but recommended for clarity)
- `aria-labelledby="[HEADER ID]"`

# Announcements for dynamic content

When Accordions reveal or hide content, assistive technologies must be able to understand what changed.

**Expansion / collapse:**

- When a panel expands, the screen reader should announce the header as: "[Title], expanded."
- When a panel collapses: "[Title], collapsed."
- Do not automatically move focus into the expanded content. Let the user navigate into it with arrow keys or virtual cursor.

# Keyboard navigation

## First focus

<df-md-img containmode url="assets/img/components/accordion/accessibility/keyboardNavigation_light.webp" darkurl="assets/img/components/accordion/accessibility/keyboardNavigation_dark.webp" alt="Accordion first focus" widthpx="1258" heightpx="410" widthpct="100"></df-md-img>

The first focusable element inside the Accordion should always be the first header.

## Tab key

- Tab → moves to the next focusable header or action button.
- Headers must be reachable regardless of expanded or collapsed state.
- Content inside a panel is only tabbable if the panel is open and contains focusable elements (links, buttons, inputs).

<df-md-img containmode url="assets/img/components/accordion/accessibility/tabKey_light.webp" darkurl="assets/img/components/accordion/accessibility/tabKey_dark.webp" alt="Accordion tab key navigation" widthpx="1258" heightpx="1156" widthpct="100"></df-md-img>

## Enter / Space

- On a header: toggles expand/collapse.
- In Radio mode: sets the selected item (closes the previously selected one).
- On a button: activates the button without toggling the panel.

<df-md-img containmode url="assets/img/components/accordion/accessibility/enterSpace_light.webp" darkurl="assets/img/components/accordion/accessibility/enterSpace_dark.webp" alt="Accordion enter and space key interaction" widthpx="1258" heightpx="688" widthpct="100"></df-md-img>

# Reading order and what to read

<df-md-img containmode url="assets/img/components/accordion/accessibility/readingOrder_light.webp" darkurl="assets/img/components/accordion/accessibility/readingOrder_dark.webp" alt="Accordion reading order" widthpx="1369" heightpx="540" widthpct="100"></df-md-img>

Screen Readers should read:
[type of the element], [text of the element], [state of the element], [selection status] - selected or not selected-

1. Header Title
2. Subtitle (if present)
3. Action button (if applicable)
4. Expanded content

# Regions or landmarks

Screen Reader should announce this region as Accordion

# Zoom

For users who zoom up to 300%, apply the responsiveness behaviour of the component.
