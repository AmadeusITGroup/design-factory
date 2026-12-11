---
order: 2
---

# Basic Usage

Use `df-button-group` to group a set of related `dfButton` actions and render them as a single visually joined control.
Project the `dfButton` elements as content.

Set `appearance` on the group to apply the same appearance to every button. The main action of the group can stand out
by setting `appearance="solid"` on its own button.

```angular-html
<df-button-group aria-label="Basic example">
  <button dfButton appearance="solid">Main Action</button>
  <button dfButton>Left</button>
  <button dfButton>Middle</button>
  <button dfButton>Right</button>
</df-button-group>
```

\
<df-demo-buttongroup-basic></df-demo-buttongroup-basic>

# Orientation

Set `orientation="vertical"` on the group to stack the buttons vertically. The default is `horizontal`.

<df-demo-buttongroup-orientation-wrapped layout="compact"></df-demo-buttongroup-orientation-wrapped>

# Sizing

Set `size` on the group to size every button consistently. It accepts `sm`, `md` and `lg`; the default is `md`.

<df-demo-buttongroup-sizing-wrapped layout="compact"></df-demo-buttongroup-sizing-wrapped>

# Disabled State

Set `disabled` on the individual `dfButton` elements that should be disabled.

<df-demo-buttongroup-disabled-wrapped layout="compact"></df-demo-buttongroup-disabled-wrapped>

# Mirror

Set `mirror` on the group when it appears on an inverse surface.

<df-demo-buttongroup-mirror-wrapped layout="compact"></df-demo-buttongroup-mirror-wrapped>

# With Dropdown

A [dropdown](/components/dropdown) can be included as the last button in a button group by using the `[dfDropdownToggle]` directive on the button and connecting it to a `df-dropdown` menu.
This is useful to hide less frequent actions.

<df-demo-buttongroup-dropdown-wrapped layout="compact"></df-demo-buttongroup-dropdown-wrapped>

# Checkbox

For compact multi-select filters, use `<df-checkbox-button-group> `with direct `<df-checkbox-button>` children. It preserves native checkbox behavior while rendering its direct `df-checkbox-button` children as buttons. Give it an accessible name with `aria-label` or `aria-labelledby`.

When choices should have gaps instead of joined borders use `spaced` and set `orientation="vertical"` to stack choices.

<df-demo-checkbox-button-group-wrapped layout="compact"></df-demo-checkbox-button-group-wrapped>

# Radio

Use `df-radio-button-group` when users must choose one option from a small set.

In addition to the features of `df-button-group`, `df-radio-button-group` manages the radio state, supports form integration through `[formField]`, and has a `spaced` input to add spacing between the buttons.

<df-demo-buttongroup-radio-wrapped layout="compact"></df-demo-buttongroup-radio-wrapped>
