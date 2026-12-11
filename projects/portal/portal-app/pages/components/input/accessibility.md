---
order: 4
---

# Correct semantic role

Input fields must use the correct ARIA role to ensure proper interaction for keyboard and screen reader users.

**Built-in:**

The Input component renders a native `<input>` element with the correct type attribute, such as text or password, and built-in keyboard support, focus management, and screen reader announcements.

**Your responsibility:**

Associate a visible `<label>` with each input via a `for` attribute that matches the input's `id`. The Form Field component provides the label slot, so make sure it is always filled with a meaningful name. For inputs without a visible label (e.g., search fields), add an `aria-label` with a concise description, such as `aria-label="Search"`. For addon fields, use `aria-describedby` to programmatically link the prefix or suffix text (e.g., "€" or "kg") so screen readers announce the unit alongside the value. For badge/chip inputs, ensure each badge is focusable and removable via the keyboard (Delete or Backspace). Announce the badge value and its removable status to screen readers. Never use `role="textbox"` if you can use a native `<input>`; native elements are always preferred.

# Input states and ARIA

The Input component has four states: Default, Error, Disabled, and Readonly. Each state has built-in visual indicators, but you must ensure that the correct ARIA attributes are applied in your implementation so screen readers announce state changes.

### Default and filled states

<df-md-img containmode url="/assets/img/components/input/accessibility/states_example_light.webp" darkurl="/assets/img/components/input/accessibility/states_example_dark.webp" alt="Default and filled states example" widthpx="528" heightpx="296" widthpct="100"></df-md-img>

**Built-in:** Visual distinction between empty and filled states.

**Your responsibility:** Ensure placeholder text is never the only label, as it disappears when the user enters a value. Screen readers announce the value or placeholder.

### Disabled state

<df-md-img containmode url="/assets/img/components/input/accessibility/disabled_state_example_light.webp" darkurl="/assets/img/components/input/accessibility/disabled_state_example_dark.webp" alt="Disabled state example" widthpx="528" heightpx="296" widthpct="100"></df-md-img>

**Built-in:** Dimmed visual appearance for the disabled state.

**Your responsibility:** Use the native `disabled` attribute, which removes the input from the tab order. Provide a visible explanation near the field of why it is unavailable; do not rely on tooltips.

### Error state

<df-md-img containmode url="/assets/img/components/input/accessibility/error_state_example_light.webp" darkurl="/assets/img/components/input/accessibility/error_state_example_dark.webp" alt="Error state example" widthpx="528" heightpx="200" widthpct="100"></df-md-img>

**Built-in:** Red border and error message slot in Form Field.

**Your responsibility:** Set `aria-invalid="true"` on the input, link the error message via `aria-describedby`, and use `aria-live="assertive"` or `role="alert"` on the error container. A screen reader announces: "Label, edit text, invalid, error message."

# Form field accessibility

**Built-in:** The Input component is designed to live inside a Form Field, which provides the structural slots for the label, help text, error message, and mandatory indicator. The component handles the visual layout and spacing between these elements.

**Your responsibility:** Wire the ARIA relationships between the input and its surrounding elements. Use `aria-describedby` to link help text and error messages to the input so screen readers announce them in context. Never use Input outside of a Form Field; it relies on the parent for accessible context and validation feedback.

### Prefilled value pattern

<df-md-img containmode url="/assets/img/components/input/accessibility/prefilled_value_light.webp" darkurl="/assets/img/components/input/accessibility/prefilled_value_dark.webp" alt="Prefilled value pattern example" widthpx="528" heightpx="200" widthpct="100"></df-md-img>

**Built-in:** The Filled configuration displays the value visually.

**Your responsibility:** Ensure the prefilled value is set as the input's `value` attribute so screen readers announce it on focus.

# Keyboard navigation

**Built-in:** The Input component's native `<input>` element provides full keyboard operability, including typing, selection, and copy/paste, out of the box. Focus indicators and the tab order for internal controls (clearance button and password toggle) are handled by the component.

**Your responsibility:** Ensure the overall page tab order is logical and that the Input is reachable at the expected position. Do not override or suppress the built-in focus styles.

### Tab / Shift+Tab - Moving focus to the input

**Built-in:** The Tab key moves focus to the input, and internal controls (clearance button, password toggle, and dropdown caret) are separate, focusable tab stops. The left icon is decorative and not focusable.

**Your responsibility:** Maintain a logical tab order on the page. Do not use `tabindex` values greater than `0`. If you dynamically show or hide fields, ensure focus is managed so the user is not lost.

### Text editing - Interacting within the input

**Built-in:** Standard text editing (arrow keys, Home/End, Ctrl+A, and Ctrl+C/V/X) is natively supported. For password inputs, the visibility toggle is keyboard-accessible via Tab and activated with Enter or Space. Readonly inputs remain focusable for text selection and copying.

**Your responsibility:** For badge inputs, ensure each badge is navigable with the arrow keys and removable with Delete or Backspace. If you implement custom keyboard shortcuts, make sure they do not conflict with native input behavior.

### Focus indicators

<df-md-img containmode url="/assets/img/components/input/accessibility/keyboard_focus_example_light.webp" darkurl="/assets/img/components/input/accessibility/keyboard_focus_example_dark.webp" alt="Focus indicators example" widthpx="528" heightpx="200" widthpct="100"></df-md-img>

**Built-in:** 2px focus ring on Tab navigation, meets WCAG 2.4.7

**Your responsibility:** Do not override or remove the focus indicator with custom CSS.
