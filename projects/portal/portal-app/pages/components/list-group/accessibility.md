---
order: 4
---

# Structure and semantics

- Use `ul` with `li` items for a collection, and `ol` with `li` items when the order is meaningful.
- In a `ul` or `ol` group, keep the `li` wrappers around button and link items.
- To name a `div` group, add `role="group"` with `aria-label` or `aria-labelledby`.
- Give the group a name with `aria-label` or `aria-labelledby` when the surrounding content does not already describe it.
- Wrap navigation lists in a `nav` element with a label.
- Do not add a `listbox`, `menu` or `tablist` role.

# Interactive items

- Use a link item when the item opens another page or view, with a real `href` or `routerLink`. Use a button item when the item performs an action on the current page.
- Use the `disabled` input to disable an item.
- Do not place links, buttons or inputs inside a button or link item. Use only phrasing content.
- When a row needs its own actions, use a static item and place the controls in its trailing slot.
- Give each control an accessible name, for example an `aria-label` on an icon button.

# Active state

- Use the `active` input to mark the current item.
- Keep a single active item when only one can be current.
- With the router, use `routerLinkActive="df-active" ariaCurrentWhenActive="page"` instead of `active`. Do not combine both on the same link.

# Content

- Use `df-icon` for leading icons.
- Mark leading images as decorative with `alt=""`.
- Do not use the title as a heading. If a static item needs a heading, place it inside the title.
- If you truncate titles or descriptions, make the full text available another way.

# Focus management

Keyboard focus _follows the visual order of items from top to bottom_. Each button and link item is a Tab stop. Static items are not focusable, but controls inside them are. Disabled items cannot receive keyboard focus.
There is no roving focus and no focus trap: _once the last item is reached, focus moves out of the list group_ to the next focusable element in the page.

# Keyboard navigation

Keyboard support is native and only applies to interactive items. Arrow keys do not move focus between items.

## Enter

_Enter_ triggers the action of the focused button item or follows the focused link item. Managing the active state is up to you: in a selection list, the item becomes active when your click handler sets `active`.

<df-md-img containmode url="/assets/img/components/list-group/accessibility/enterillustration_light.webp" darkurl="/assets/img/components/list-group/accessibility/enterillustration_dark.webp" alt="Enter triggers the focused list group item" widthpx="1014" heightpx="888" widthpct="100"></df-md-img>

## Space

_Space_ triggers the action of the focused button item. It does not follow link items.

## Tab

_Tab_ moves focus to the next focusable element.

<df-md-img containmode url="/assets/img/components/list-group/accessibility/tabillustration_light.webp" darkurl="/assets/img/components/list-group/accessibility/tabillustration_dark.webp" alt="Tab moves focus to the next element" widthpx="1014" heightpx="884" widthpct="100"></df-md-img>

## Shift+Tab

_Shift+Tab_ moves focus to the previous focusable element.

<df-md-img containmode url="/assets/img/components/list-group/accessibility/shift_tabillustration_light.webp" darkurl="/assets/img/components/list-group/accessibility/shift_tabillustration_dark.webp" alt="Shift+Tab moves focus to the previous element" widthpx="1014" heightpx="884" widthpct="100"></df-md-img>
