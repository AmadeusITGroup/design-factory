---
order: 2
---

# Basic usage

You can have a basic card starting with `<df-card>` as the container. Inside you can put an image with `dfCardMedia`,
a `<df-card-header>` for the title and its `<df-card-subtitle>`, a `<df-card-body>` for the main content, and a
`<df-card-caption>` for supporting text.

The image can be flush with the card edges or padded with `withPadding`, which insets it by the card spacing and
rounds its corners.

<df-demo-card-basic-wrapped layout="compact"></df-demo-card-basic-wrapped>

# Call to action

For separate actions, put buttons or links in `<df-card-actions>` after `<df-card-body>`.

<df-demo-card-actions-wrapped layout="compact"></df-demo-card-actions-wrapped>

# Cards as buttons and links

Use `<button dfCardButton>` when the whole card triggers an action, or `<a dfCardLink>` when it navigates somewhere. Each one's
content names it unless you set `aria-label` or `aria-labelledby`.

<df-md-alert type="warning">Do not put interactive elements (buttons, links, inputs...) inside a button or link card.</df-md-alert>

<df-demo-card-button-wrapped layout="compact"></df-demo-card-button-wrapped>

# Cards as checkboxes and radio buttons

For independent selections, put `<df-card-checkbox>` cards in a `<df-card-checkbox-group>` and bind `[(checked)]`
on each card. The group's `hideCheckboxButton` input hides all checkbox indicators.

<df-demo-card-checkbox-wrapped layout="compact"></df-demo-card-checkbox-wrapped>

For a single selection, put `<df-card-radio>` cards in a `<df-card-radio-group>`. Bind `[(value)]` on the group and
give each card a distinct `value`. The group's `hideRadioButton` input hides all radio indicators.

<df-demo-card-radio-wrapped layout="compact"></df-demo-card-radio-wrapped>

# Card group

`<df-card-group>` joins plain `<df-card>` components side by side. Put the cards directly inside the group.
Below the `sm` breakpoint, they stack with gaps between them and keep their individual rounded corners.

<df-demo-card-group-wrapped layout="compact"></df-demo-card-group-wrapped>

You can put `<df-card-checkbox>` cards in a `<df-card-checkbox-group>`.

<df-demo-card-group-checkbox-wrapped layout="compact"></df-demo-card-group-checkbox-wrapped>

Use `<df-card-radio>` cards in a `<df-card-radio-group>` for a single selection.

<df-demo-card-group-radio-wrapped layout="compact"></df-demo-card-group-radio-wrapped>
