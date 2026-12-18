---
order: 2
---

# Static list

Use `<ul dfListGroup>` with `<li dfListGroupItem>` items when the content is a collection. Add `aria-label` to name the
list. A static item has no hover, active or disabled state, and it can contain independent controls.

```angular-html
<ul dfListGroup aria-label="Travel services">
  <li dfListGroupItem>Flights</li>
  <li dfListGroupItem>Hotels</li>
  <li dfListGroupItem>Car rentals</li>
  <li dfListGroupItem>Trains</li>
</ul>
```

\
<df-demo-list-basic></df-demo-list-basic>

A `<div dfListGroup>` has no role. To label it, add `role="group"` and `aria-label`.

# Borderless

Add `borderless` to remove the outer border and radius. The separators stay. Use it to place a list edge to edge in a
container, such as a card.

```angular-html
<df-card>
  <df-card-header>
    <h3>Payment</h3>
  </df-card-header>
  <ul dfListGroup borderless aria-label="Payment details">
    <li dfListGroupItem>Card ending 4242</li>
    <li dfListGroupItem>Paid on 12 March</li>
    <li dfListGroupItem>Total: EUR 248.00</li>
  </ul>
</df-card>
```

\
<df-demo-list-borderless></df-demo-list-borderless>

# Button items

Add `dfListGroupItem` to a `<button>` for actions or selection. Its `type` defaults to `button`, and `disabled` is the
native attribute. Set `[active]` to show the current item. The button then gets `aria-current="true"`.

The list group does not enforce a single selection. You own the state.

<df-demo-list-button-wrapped layout="compact"></df-demo-list-button-wrapped>

In a `ul` group, keep the `li` wrappers:

```angular-html
<ul dfListGroup aria-label="Agents">
  <li>
    <button dfListGroupItem [active]="selectedId() === 'jane'" (click)="selectedId.set('jane')">Jane Cooper</button>
  </li>
</ul>
```

# Structured items

Place `<df-list-group-item-content>` inside a `dfListGroupItem` to make the item a row. The content fills the available
space and stacks its children vertically: use `<df-list-group-item-title>` for the main text and
`<df-list-group-item-description>` for secondary text.

Place an icon or other leading content before the content element, and a `<df-list-group-item-trailing>` after it for a
date, badge or counter. Without the content element, the item remains a plain block.

<df-demo-list-structured-wrapped layout="compact"></df-demo-list-structured-wrapped>

The title is not a heading. Leading images must be decorative (`alt=""`). `df-icon` is already hidden from assistive
technologies.

# Static rows with actions

A row with its own actions is a static item with separate controls in its trailing slot. Give each icon button an
`aria-label` that names its row.

The trailing slot is top-aligned by default. Add `centered` to `<df-list-group-item-trailing>` to vertically center
the slot within the row.

<df-md-alert type="warning">Do not put interactive elements (buttons, links, inputs...) inside a button item.</df-md-alert>

<df-demo-list-actions-wrapped layout="compact"></df-demo-list-actions-wrapped>
