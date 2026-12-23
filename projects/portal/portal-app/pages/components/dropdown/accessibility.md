---
order: 4
---

# Correct ARIA role

Use semantic roles and states to ensure assistive technologies correctly interpret the Dropdown and its menu:

- The dropdown trigger must be a `button` element.
- Use `aria-controls="(id of the menu container)"` to associate the trigger with the menu.
- Use `aria-expanded="true | false"` to reflect the open or closed state of the menu.
- Set `role="listbox"` on the dropdown when using the listbox pattern. The component applies `aria-haspopup="listbox"`
  to the trigger, `role="listbox"` to the rendered popup, and `role="option"` to each dropdown item.
- Provide the states required by the chosen pattern, such as `aria-selected` for selectable options.
- Use `aria-live="polite"` on the menu container to announce state changes to screen reader users.

Without `aria-live`, a screen reader user focused on the trigger button may not know the menu has appeared. With `aria-live="polite"`, the screen reader announces the change immediately, keeping the user informed without requiring manual navigation. This aligns with **WCAG 4.1.3 Status Messages (AA)**.

Avoid using generic containers (`div`, `span`) without roles, as this prevents correct screen reader interpretation.

# Keyboard navigation

## Open the menu

The Dropdown trigger must be fully operable using the keyboard. When users navigate through the page using **Tab**, the trigger must receive focus in the natural tab order. Activating the trigger using **Enter** or **Space** opens the dropdown menu.

<df-md-img containmode url="assets/img/components/dropdown/accessibility/openthemenu_light.webp" darkurl="assets/img/components/dropdown/accessibility/openthemenu_dark.webp" alt="Open the Dropdown menu with keyboard" widthpx="1290" heightpx="424" widthpct="100"></df-md-img>

## Navigating the menu

Once the dropdown menu is open, keyboard navigation moves inside the menu and follows a predictable, linear pattern.

- **Arrow Up** / **Arrow Down** move focus between menu items without wrapping past the first or last item.
- **Enter** or **Space** activates the focused item and closes the menu.
- **Escape** closes the menu and returns focus to the trigger.
- **Tab** from the trigger moves focus to the first menu item, whether the menu is displayed above or below the trigger.
- **Tab** from a menu item moves focus out of the menu to the next focusable element after the trigger, closing the menu automatically. The menu also closes whenever focus leaves the Dropdown entirely.
- **Shift+Tab** from a menu item moves focus back to the trigger.

<df-md-img containmode url="assets/img/components/dropdown/accessibility/navigatingthemenu_light.webp" darkurl="assets/img/components/dropdown/accessibility/navigatingthemenu_dark.webp" alt="Navigate the Dropdown menu with keyboard" widthpx="1452" heightpx="490" widthpct="100"></df-md-img>

# Accessible labels

- The Dropdown trigger must have a clear accessible name that describes its purpose (e.g. "More actions", "Options").
- Icon‑only triggers must provide an accessible label via `aria-label` or equivalent.
- Menu items must have concise, descriptive labels that clearly communicate the action.

Do not rely on icons alone to convey meaning.
