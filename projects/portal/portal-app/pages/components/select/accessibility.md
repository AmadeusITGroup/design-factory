---
order: 4
---

# Select states and ARIA

Keep visual states and programmatic states consistent. Empty, selected, unavailable and invalid fields must remain understandable without colour alone.

## Default and filled states

Keep the label visible when a placeholder is replaced by a value. Expose the selected value and expanded or collapsed state.

<df-md-img containmode url="assets/img/components/select/accessibility/states_example_light.webp" darkurl="assets/img/components/select/accessibility/states_example_dark.webp" alt="Select default and filled states" widthpx="428" heightpx="448" widthpct="100"></df-md-img>

## Disabled state

Use disabled on a native select. For a custom disabled control, expose aria-disabled and prevent opening or changes. Explain why it is unavailable where useful.

<df-md-img containmode url="assets/img/components/select/accessibility/disabled_state_example_light.webp" darkurl="assets/img/components/select/accessibility/disabled_state_example_dark.webp" alt="Select disabled state" widthpx="728" heightpx="448" widthpct="100"></df-md-img>

## Error state

Set aria-invalid="true" and associate a specific error message using aria-describedby. Announce new validation feedback without repeatedly interrupting the user.

<df-md-img containmode url="assets/img/components/select/accessibility/error_state_example_light.webp" darkurl="assets/img/components/select/accessibility/error_state_example_dark.webp" alt="Select error state" widthpx="728" heightpx="316" widthpct="100"></df-md-img>

## Readonly

A native select has no readonly attribute. Choose an appropriate read-only presentation or implement the custom pattern explicitly; do not treat disabled and read-only as interchangeable.

# Keyboard navigation

<div class="container-fluid p-0">
<div class="row align-items-center mb-3">
<div class="col-12 col-md-4">
<df-md-img containmode url="assets/img/components/select/accessibility/keys/tab_shift_tab_light.webp" darkurl="assets/img/components/select/accessibility/keys/tab_shift_tab_dark.webp" alt="tab and shift + tab keys" widthpx="378" heightpx="296"></df-md-img>
</div>
<div class="col-12 col-md-8">
Move to or away from the trigger in the normal page tab order. Keep clear and remove controls keyboard accessible; do not use positive tabindex values.
</div>
</div>
<div class="row align-items-center mb-3">
<div class="col-12 col-md-4">
<df-md-img containmode url="assets/img/components/select/accessibility/keys/enter_space_light.webp" darkurl="assets/img/components/select/accessibility/keys/enter_space_dark.webp" alt="enter and space keys" widthpx="318" heightpx="296"></df-md-img>
</div>
<div class="col-12 col-md-8">
Open a closed popup. In single selection, Enter commits the active option and closes the popup.
</div>
</div>
<div class="row align-items-center mb-3">
<div class="col-12 col-md-4">
<df-md-img containmode url="assets/img/components/select/accessibility/keys/arrows_light.webp" darkurl="assets/img/components/select/accessibility/keys/arrows_dark.webp" alt="arrow up and arrow down keys" widthpx="402" heightpx="296"></df-md-img>
</div>
<div class="col-12 col-md-8">
Move the active option through the list and scroll it into view. Keep focus, active state and selected state distinguishable.
</div>
</div>
<div class="row align-items-center mb-3">
<div class="col-12 col-md-4">
<df-md-img containmode url="assets/img/components/select/accessibility/keys/home_end_light.webp" darkurl="assets/img/components/select/accessibility/keys/home_end_dark.webp" alt="home and end keys" widthpx="316" heightpx="296"></df-md-img>
</div>
<div class="col-12 col-md-8">
Move to the first or last option when the popup is open. Skip items that are not selectable.
</div>
</div>
<div class="row align-items-center mb-3">
<div class="col-12 col-md-4">
<df-md-img containmode url="assets/img/components/select/accessibility/keys/escape_light.webp" darkurl="assets/img/components/select/accessibility/keys/escape_dark.webp" alt="escape key" widthpx="340" heightpx="200"></df-md-img>
</div>
<div class="col-12 col-md-8">
Close the popup and return focus to the trigger. Do not unexpectedly discard the previously committed value.
</div>
</div>
<div class="row align-items-center mb-3">
<div class="col-12 col-md-4">
<df-md-img containmode url="assets/img/components/select/accessibility/keys/space_multi_light.webp" darkurl="assets/img/components/select/accessibility/keys/space_multi_dark.webp" alt="space key" widthpx="318" heightpx="200"></df-md-img>
</div>
<div class="col-12 col-md-8">
Toggle the active option without clearing other selected options. Keep the list open while users choose several values and expose every selected state.
</div>
</div>
</div>
