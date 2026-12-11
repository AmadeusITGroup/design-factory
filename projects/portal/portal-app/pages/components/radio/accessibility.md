---
order: 4
---

# Correct semantic role

The component uses a native `<input type="radio">` with automatic label association and shared name management within
groups. If you are not using the Design Factory components, you need to handle label association and grouping yourself.

**Built into the component**

- The `<df-radio>` component renders a native `<input type="radio">` element with built-in keyboard operability and screen reader announcements.
- The content of `<df-radio>` is automatically placed inside an associated `<label>`, no manual `for` attribute needed.
- The `name` attribute is managed automatically by `<df-radio-group>`: you can set it explicitly on the group, otherwise a name is generated and shared across all `<df-radio>` children.

**What you need to do**

- Provide concise, visible label text as the content of each `<df-radio>`. If no visible label is present, provide `aria-label` or `aria-labelledby` with a concise description (e.g. `aria-label="Economy class"`).
- Use `role="radio"` only for custom implementations, native inputs are always preferred.

<df-md-img containmode url="/assets/img/components/radio/accessibility/semantic-role-label-light.webp" darkurl="/assets/img/components/radio/accessibility/semantic-role-label-dark.webp" alt="Semantic role label example" widthpx="238" heightpx="300" widthpct="100"></df-md-img>

Visible label: `<label for="id">` associates the text with the radio button → SR reads: "Label, radio button, not checked"

# Radio Button states and ARIA

Radio buttons communicate their state to assistive technology through their native semantics. The checked state is
announced automatically for native radio buttons; do not add `aria-checked` to the native inputs. Unlike checkboxes,
radio buttons do not have an indeterminate state.

Disabled radio buttons should use the native `disabled` attribute. Since disabled radio buttons are not focusable,
always provide a visible explanation near the radio button of why the option is unavailable. Do not rely on tooltips
to explain disabled state - they are unreachable for screen readers and keyboard users.

### Selection states

<df-md-img containmode url="/assets/img/components/radio/accessibility/states-light.webp" darkurl="/assets/img/components/radio/accessibility/states-dark.webp" alt="Selection states example" widthpx="238" heightpx="340" widthpct="100"></df-md-img>

**Built in:** visual states for selected and unselected

**What you need to do:** the checked state is announced automatically for native radio buttons, no additional ARIA attributes needed for selection

### Disabled state

<df-md-img containmode url="/assets/img/components/radio/accessibility/disabled-state-light.webp" darkurl="/assets/img/components/radio/accessibility/disabled-state-dark.webp" alt="Disabled state example" widthpx="238" heightpx="340" widthpct="100"></df-md-img>

**Built in:** visual styling for the disabled state, native `disabled` attribute on the `<input type="radio">` element

**What you need to do:** set the `disabled` input of the `<df-radio>` component directly or through Angular forms, and always provide a visible explanation nearby for why the option is unavailable (do not rely on tooltips, they are unreachable for keyboard and screen reader users).

### Error state

<df-md-img containmode url="/assets/img/components/radio/accessibility/error-state-light.webp" darkurl="/assets/img/components/radio/accessibility/error-state-dark.webp" alt="Error state example" widthpx="238" heightpx="300" widthpct="100"></df-md-img>

**Built in:** visual error styling (red border) and `aria-invalid="true"` on the `<df-radio-group>` element when the bound form control is touched and invalid.

**Built in when used with `<df-form-field>`:** `aria-describedby` on the `<df-radio-group>` element is associated with the visible error and hint messages.

**What you need to do:** wrap the group in `<df-form-field>`, bind the group to the form control, and provide a `<df-error>` message.

### Required / Mandatory state

<df-md-img containmode url="/assets/img/components/radio/accessibility/mandatory-light.webp" darkurl="/assets/img/components/radio/accessibility/mandatory-dark.webp" alt="Required / Mandatory state example" widthpx="238" heightpx="260" widthpct="100"></df-md-img>

**Built in:** the group receives `aria-required="true"` automatically when it is bound to a required form control or when `[required]="true"` is set on the group.

**Built in when used with `<df-form-field>`:** visual indicator (*) for required fields

**What you need to do:** set `[required]="true"` on `<df-radio-group>` or use a required form validator.

# Radio button group accessibility

The Design Factory provides the `<df-radio-group>` component, which automatically applies `role="radiogroup"`, you do not need to use a `<fieldset>` element. You need to wrap `<df-radio-group>` inside a `<df-form-field>` with a `<df-label>` to provide the accessible group name, which is announced by screen readers when focus enters the group.

### Radio button group with `<df-radio-group>`

<df-md-img containmode url="/assets/img/components/radio/accessibility/group-light.webp" darkurl="/assets/img/components/radio/accessibility/group-dark.webp" alt="Radio button group with form field label example" widthpx="278" heightpx="440" widthpct="100"></df-md-img>

**Built in:** `<df-radio-group>` automatically applies `role="radiogroup"`

**What you need to do:** wrap it in `<df-form-field>` + `<df-label>` to provide the group name → SR reads: "Group label, radio group"

### Preselected option pattern

<df-md-img containmode url="/assets/img/components/radio/accessibility/preselected-light.webp" darkurl="/assets/img/components/radio/accessibility/preselected-dark.webp" alt="Preselected radio button example" widthpx="278" heightpx="500" widthpct="100"></df-md-img>

**What you need to do:** preselect one radio button by default when applicable, this ensures a value is always submitted with the form and avoids an empty initial state

# Keyboard navigation

The component supports full keyboard operation out of the box. You need to maintain a logical tab order and not remove radio buttons from the focus sequence.

### Tab / Shift+Tab - Moving focus to the group

**Built into the component:** Tab moves focus into/out of the radio group as a whole. When no option is selected, Tab focuses the first radio button. When an option is selected, Tab focuses the selected one. Shift+Tab moves focus to the previous focusable element.

**What you need to do:** do not alter the natural tab order. Ensure the radio group is placed logically in the document flow.

### Arrow keys - Navigating within the group

**Built into the component:** Arrow keys (Up/Down or Left/Right) move focus and selection between radio buttons. Navigation wraps from last to first. Space selects the focused radio button if not already selected.

**What you need to do:** do not override or intercept arrow key behavior within the group.

### Focus indicators

<df-md-img containmode url="/assets/img/components/radio/accessibility/keyboard-focus-light.webp" darkurl="/assets/img/components/radio/accessibility/keyboard-focus-dark.webp" alt="Focus indicators example" widthpx="238" heightpx="300" widthpct="100"></df-md-img>

**Built in:** 2px focus ring on Tab navigation, compliant with WCAG 2.4.7

**What you need to do:** do not override or remove the focus indicator in your styles
