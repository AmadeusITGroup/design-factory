---
order: 4
---

# Correct semantic role

A button group is a composition of multiple interactive controls wrapped in the same container. The role assigned to the container vary depending on the button group variant.

- For buttons and checkboxes, the container uses `role="group"`
- For radio groups, the container uses `role="radiogroup"`

Do not rely on visual appearance alone to communicate selection — a solid button without an ARIA state attribute is indistinguishable from a default primary button for assistive technologies.

# ARIA labels and group labelling

Every button group must have an accessible name via `aria-label` or `aria-labelledby` on its container. This name should describe what the group controls, not list its options — for example: `aria-label="View mode"` rather than `aria-label="Grid, List, Table"`. Individual buttons within the group do not need separate `aria-label`s if their text labels are already descriptive.

# Keyboard navigation

Button groups must be fully operable using a keyboard alone. The navigation model depends on the configuration.

## Tab / Shift+Tab — Moving inside groups

<df-md-img containmode url="assets/img/components/buttongroup/accessibility/tab_light.webp" darkurl="assets/img/components/buttongroup/accessibility/tab_dark.webp" alt="Tab navigation in button groups" widthpx="828" heightpx="552" widthpct="100"></df-md-img>

<df-md-img containmode url="assets/img/components/buttongroup/accessibility/tab_shift_light.webp" darkurl="assets/img/components/buttongroup/accessibility/tab_shift_dark.webp" alt="Tab and Shift+Tab navigation in button groups" widthpx="828" heightpx="552" widthpct="100"></df-md-img>

For all configurations except "Radio": each button is a separate tab stop. Tab moves focus forward through the group; Shift+Tab moves it backward.

For "Radio" button group configurations: only the currently active button is accessible by Tab. Pressing Tab from the focused radio button in the group jumps to the next focusable element outside the group.

## Arrow keys — Navigating within Radio groups and dropdown

### Dropdown

<df-md-img containmode url="assets/img/components/buttongroup/accessibility/arrow_keys_dropdown_light.webp" darkurl="assets/img/components/buttongroup/accessibility/arrow_keys_dropdown_dark.webp" alt="Arrow keys navigation in dropdown button groups" widthpx="892" heightpx="794" widthpct="100"></df-md-img>

### Radio group

<df-md-img containmode url="assets/img/components/buttongroup/accessibility/arrow_keys_radio_group_light.webp" darkurl="assets/img/components/buttongroup/accessibility/arrow_keys_radio_group_dark.webp" alt="Arrow keys navigation in radio button groups" widthpx="794" heightpx="512" widthpct="100"></df-md-img>

## Enter / Space - Triggering the action

<df-md-img containmode url="assets/img/components/buttongroup/accessibility/enter_space_light.webp" darkurl="assets/img/components/buttongroup/accessibility/enter_space_dark.webp" alt="Enter and Space activation in button groups" widthpx="790" heightpx="416" widthpct="100"></df-md-img>

When a button is focused, `Enter` or `Space` activates it.

In Basic and Spaced configurations, space/enter runs the action of the focused button.

In Checkbox configurations, `Enter` or `Space` toggles the focused option.
