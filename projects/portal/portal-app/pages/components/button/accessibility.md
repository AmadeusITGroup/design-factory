---
order: 4
---

# Correct semantic role

Buttons must use the correct ARIA role to ensure proper interaction for keyboard and screen reader users.

- Use `<button>` for actions that do not navigate. Buttons trigger in-page behavior such as submitting a form, opening a modal, or deleting an item.
- Use `<a href="...">` (link) when the action navigates to a new page or URL. A link can be visually styled as a button when it represents a navigational action that benefits from button-level prominence (e.g., a "Back" button pointing to the previous page).
- For icon-only buttons with no visible label, add `aria-label` with a concise action description: e.g. `aria-label="Close dialog"`.

# Disabled buttons

Disabled buttons require special attention for accessibility. The native `disabled` attribute removes the element from the tab order and prevents any interaction, making it difficult to rely on interactive mechanisms (such as tooltips or ARIA-based descriptions) to communicate why an action is unavailable.

Always provide a clear explanation of why an action is disabled. Since disabled buttons are not focusable:

- Do not attach interaction-based elements (e.g., tooltips or popovers) to the button itself.
- Instead, surface the explanation through visible, non-interactive content such as helper text or inline messages near the button.

# ARIA labels for icon-only buttons

Icon-only buttons have no visible text label. Screen readers rely entirely on an accessible name to announce the button's purpose. Without it, the button will be announced as unlabelled or by its icon character code - which is meaningless to users.

<df-md-img containmode url="assets/img/components/button/accessibility/icon_only_light.webp" darkurl="assets/img/components/button/accessibility/icon_only_dark.webp" alt="ARIA labels for icon-only buttons example" widthpx="392" heightpx="392" widthpct="100"></df-md-img>

# Keyboard navigation

Buttons must be fully operable using a keyboard alone, without requiring a mouse or touch input.

## Tab / Shift+Tab - Moving focus

<df-md-col-2>
<df-md-col-item>

<df-md-img containmode url="assets/img/components/button/accessibility/tab_light.webp" darkurl="assets/img/components/button/accessibility/tab_dark.webp" alt="Tab key moving focus" widthpx="604" heightpx="480" widthpct="100"></df-md-img>

</df-md-col-item>
<df-md-col-item>

<df-md-img containmode url="assets/img/components/button/accessibility/shift_tab_light.webp" darkurl="assets/img/components/button/accessibility/shift_tab_dark.webp" alt="Shift+Tab key moving focus" widthpx="604" heightpx="480" widthpct="100"></df-md-img>

</df-md-col-item>
</df-md-col-2>

All buttons must be reachable by keyboard using the Tab key in a logical document order. Avoid removing buttons from the tab order unless they are genuinely hidden or inert.

- **Tab** - Moves focus to the next interactive element
- **Shift + Tab** - Moves focus to the previous interactive element

## Enter / Space - Triggering the action

<df-md-img containmode url="assets/img/components/button/accessibility/space_key_light.webp" darkurl="assets/img/components/button/accessibility/space_key_dark.webp" alt="Space or Enter key activates the button" widthpx="578" heightpx="480" widthpct="100"></df-md-img>

- **Space** or **Enter** - Activates the button
