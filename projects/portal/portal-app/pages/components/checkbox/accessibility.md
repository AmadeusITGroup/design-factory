---
order: 4
---

# Correct semantic role

The component uses a native `<input type="checkbox">`, which provides built-in keyboard and screen reader support. You need to provide label text as content inside each checkbox.

**Built into the component**

The Checkbox component renders a native `<input type="checkbox">` element, which automatically provides keyboard operability (Space to toggle, Tab to focus) and screen reader announcements (role, state, and name). The component internally renders a `<label>` element with a `for` attribute pointing to the checkbox's `id`, associating the projected text content with the input.

**What you need to do**

Provide checkbox label text as content inside `<df-checkbox>`. The component handles the `<label for="id">` association automatically.

<df-md-img containmode url="/assets/img/components/checkbox/accessibility/semantic_role_label_light.webp" darkurl="/assets/img/components/checkbox/accessibility/semantic_role_label_dark.webp" alt="Semantic role label example" widthpx="254" heightpx="300" widthpct="100"></df-md-img>

Visible label: the component associates the text with the checkbox → SR reads: "Label, checkbox, not checked"

# Checkbox states and ARIA

The component handles the visual rendering of all states (checked, unchecked, indeterminate, disabled, error). Most ARIA attributes are managed automatically by the component when used inside `<df-form-field>`.

### Selection states

<df-md-img containmode url="/assets/img/components/checkbox/accessibility/states_example_light.webp" darkurl="/assets/img/components/checkbox/accessibility/states_example_dark.webp" alt="Selection states example" widthpx="254" heightpx="340" widthpct="100"></df-md-img>

**Built in:**

Visual states for checked, unchecked, and indeterminate. The `indeterminate` DOM property is set by the component via the `indeterminate` input. Screen readers announce the mixed state automatically from the native property — no additional ARIA attributes are needed.

**What you need to do:**

Bind the `indeterminate` input on `<df-checkbox>` when the checkbox represents a partially selected group. The component handles the rest.

### Disabled state

<df-md-img containmode url="/assets/img/components/checkbox/accessibility/disabled_state_example_light.webp" darkurl="/assets/img/components/checkbox/accessibility/disabled_state_example_dark.webp" alt="Disabled state example" widthpx="254" heightpx="340" widthpct="100"></df-md-img>

**Built in:**

Visual styling for the disabled state. The component applies the native `disabled` attribute to the underlying input automatically.

**What you need to do:**

Set the `disabled` input on `<df-checkbox>` or on `<df-checkbox-group>` to disable all children. Always provide a visible explanation nearby for why the option is unavailable (do not rely on tooltips, they are unreachable for keyboard and screen reader users).

### Error state

<df-md-img containmode url="/assets/img/components/checkbox/accessibility/error_state_example_light.webp" darkurl="/assets/img/components/checkbox/accessibility/error_state_example_dark.webp" alt="Error state example" widthpx="254" heightpx="300" widthpct="100"></df-md-img>

**Built in:**

Visual error styling (red border). When used inside `<df-form-field>`, `aria-invalid` and `aria-describedby` are managed automatically based on the control's validation state. Error messages from `<df-error>` are linked via `aria-describedby` without additional configuration.

**What you need to do:**

Place `<df-error>` elements inside the parent `<df-form-field>`. The component sets `aria-invalid="true"` when the control is touched and invalid, and links visible error messages through `aria-describedby` automatically → SR reads: "Label, checkbox, invalid, error message"

### Required / Mandatory state

<df-md-img containmode url="/assets/img/components/checkbox/accessibility/mandatory_example_light.webp" darkurl="/assets/img/components/checkbox/accessibility/mandatory_example_dark.webp" alt="Required / Mandatory state example" widthpx="270" heightpx="260" widthpct="100"></df-md-img>

**Built in:**

Visual indicator (*) for required fields. The component applies the native `required` attribute on individual checkboxes and `aria-required` on checkbox groups automatically.

**What you need to do:**

Set the `required` input on `<df-checkbox>` or let it be inferred from Angular forms validators. For checkbox groups, `aria-required` is set automatically on the group container when required.

# Checkbox group accessibility

The Checkbox Group component provides the grouping structure using `role="group"` with `aria-labelledby`. You need to place a `<df-label>` alongside the group inside `<df-form-field>` to provide the group's accessible name.

### Checkbox group with label

<df-md-img containmode url="/assets/img/components/checkbox/accessibility/group_example_light.webp" darkurl="/assets/img/components/checkbox/accessibility/group_example_dark.webp" alt="Checkbox group with fieldset and legend example" widthpx="288" heightpx="440" widthpct="100"></df-md-img>

**Built in:**

The `<df-checkbox-group>` component uses `role="group"` and receives its accessible name through `aria-labelledby` pointing to the associated `<df-label>`.

**What you need to do:**

Place a `<df-label>` as a sibling within `<df-form-field>` to provide the group's accessible name → SR reads: "Group label, group"

### Select all pattern with indentation

<df-md-img containmode url="/assets/img/components/checkbox/accessibility/group_select_all_example_light.webp" darkurl="/assets/img/components/checkbox/accessibility/group_select_all_example_dark.webp" alt="Select all pattern with indentation example" widthpx="338" heightpx="500" widthpct="100"></df-md-img>

**Built in:**

The `<df-checkbox-group>` component supports a parent checkbox for the select-all pattern via the `parent` and `childChecked` inputs. The group exposes `allChildrenChecked` and `indeterminate` signals and emits `parentChange` when the parent checkbox is toggled.

**What you need to do:**

Bind the parent checkbox's `checked` and `indeterminate` inputs to the group's computed state. Define child checkboxes inside a `.df-nested-checkboxes` container for visual indentation. The `indeterminate` DOM property is set automatically when children are partially selected.

# Keyboard navigation

The component supports full keyboard operation out of the box. You need to maintaining a logical tab order and not removing checkboxes from the focus sequence.

### Tab / Shift+Tab - Moving focus

**Built into the component:**

Each checkbox is focusable via Tab and Shift+Tab in document order.

**What you need to do:**

Maintain a logical tab order in your layout. Do not set `tabindex="-1"` on checkboxes unless they are genuinely hidden or inert. Within a checkbox group, ensure each checkbox remains individually tabbable.

### Space - Toggling the checkbox

**Built into the component:**

Pressing Space toggles the checkbox between checked and unchecked.

**What you need to do:**

For indeterminate checkboxes, define the resolution behavior when Space is pressed, should it resolve to checked or unchecked? This depends on your implementation context.

### Focus indicators

<df-md-img containmode url="/assets/img/components/checkbox/accessibility/keyboard_focus_example_light.webp" darkurl="/assets/img/components/checkbox/accessibility/keyboard_focus_example_dark.webp" alt="Focus indicators example" widthpx="254" heightpx="300" widthpct="100"></df-md-img>

**Built in:**

2px focus ring on Tab navigation, compliant with WCAG 2.4.7

**What you need to do:**

Do not override or remove the focus indicator in your styles
