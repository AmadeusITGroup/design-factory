# Card

## API

Import all card parts and groups from `@design-factory/angular/card`.
Static cards keep your content order. A card is made of sibling sections: `df-card-header` for the title,
`df-card-body` for the content and `df-card-actions` for independent links or buttons. Each section pads itself
inline, and the card separates them with a `--df-spacing-5` gap. Use `borderless` to remove the card border.

```html
<df-card>
  <img dfCardMedia />
  <df-card-header />
  <df-card-body />
  <df-card-actions />
</df-card>
```

### Cards with images

Place `dfCardMedia` directly in the card. By default it touches the card edges. Set `withPadding` to inset it by
`--df-spacing-5` and round its corners.

```html
<df-card>
  <img dfCardMedia src="assets/boot-polish.webp" alt="" />
  <df-card-header>
    <h3>Boot polish</h3>
    <df-card-subtitle>Waterproof protection</df-card-subtitle>
  </df-card-header>
  <df-card-body>
    <df-card-caption>Leather care</df-card-caption>
    <p>Waterproofs leather and restores its shine.</p>
  </df-card-body>
  <df-card-actions>
    <a href="/products/boot-polish">Details</a>
  </df-card-actions>
</df-card>

<df-card>
  <img dfCardMedia withPadding src="assets/boot-polish.webp" alt="" />
  <df-card-header><h3>Boot polish</h3></df-card-header>
  <df-card-body>
    <p>Waterproofs leather and restores its shine.</p>
  </df-card-body>
  <df-card-actions>
    <a href="/products/boot-polish">Details</a>
  </df-card-actions>
</df-card>
```

### Joined cards

`df-card-group` joins cards in a row at 576px and above. Below that width, cards stack with a
`--df-spacing-5` gap and keep their individual rounded corners. Checkbox and radio cards join the same way when the
group sits inside their choice group.

```html
<df-card-group>
  <df-card>
    <df-card-header><h3>Outbound itinerary</h3></df-card-header>
    <df-card-body><p>View your outbound flights.</p></df-card-body>
  </df-card>
  <df-card>
    <df-card-header><h3>Return itinerary</h3></df-card-header>
    <df-card-body><p>View your return flights.</p></df-card-body>
  </df-card>
</df-card-group>
```

### Clickable card

A clickable card comes in two variants: add `dfCardButton` to a native `<button>` for an action, or `dfCardLink` to a
native `<a>` for navigation. The whole card is then that button or link. Use text or spans, not headings, paragraphs
or lists. The content names the card unless it has `aria-label` or `aria-labelledby`. Do not nest links, buttons,
inputs or `df-card-actions` inside clickable or choice cards.

```html
<button dfCardButton (click)="openProduct()" [disabled]="unavailable()">
  <df-card-header>Boot polish</df-card-header>
  <df-card-body>
    <span>Waterproofs leather and restores its shine.</span>
  </df-card-body>
</button>

<a dfCardLink routerLink="/products/boot-polish">
  <df-card-header>Boot polish</df-card-header>
</a>
```

A disabled link card gets `aria-disabled="true"`, leaves the tab order and does not navigate. Visited link cards keep
the card colors.

### Checkbox and radio cards

Bind each checkbox's `checked` state or the radio group's `value`. A visible indicator requires a `df-card-header`;
without one, the indicator is always hidden, even if the card's hide input is `false`. With a header, hide indicators
with `hideCheckboxButton` or `hideRadioButton`; an explicit card-level value overrides the group setting.
Native keyboard and form behavior remain available when indicators are hidden. Choice groups do not lay out their
cards; to join them, wrap the choice cards in a `df-card-group` inside the choice group.

`DfCardCheckboxGroup` inherits `DfCheckboxGroup` to reuse its form behavior and inputs. Its CSS resets the inherited
checkbox-group layout. The inherited `size` input has no visual effect on cards.

Choice cards support the same flush and padded images as static cards. The visible indicator stays beside the
header, even when an image comes before it.

```html
<df-card-radio-group [(value)]="product" aria-label="Products">
  <df-card-radio value="flush">
    <img dfCardMedia src="assets/boot-polish.webp" alt="" />
    <df-card-header>Flush image</df-card-header>
  </df-card-radio>
  <df-card-radio value="padded">
    <img dfCardMedia withPadding src="assets/boot-polish.webp" alt="" />
    <df-card-header>Padded image</df-card-header>
  </df-card-radio>
</df-card-radio-group>
```

```html
<df-card-checkbox-group aria-label="Extras" hideCheckboxButton>
  <df-card-checkbox [(checked)]="insurance">
    <df-card-header>Travel insurance</df-card-header>
    <df-card-body>
      <df-card-caption>Cancellation and medical cover.</df-card-caption>
    </df-card-body>
  </df-card-checkbox>
  <df-card-checkbox [(checked)]="lounge">
    <df-card-header>Lounge access</df-card-header>
    <df-card-body>
      <df-card-caption>Relax before departure.</df-card-caption>
    </df-card-body>
  </df-card-checkbox>
</df-card-checkbox-group>

<df-card-radio-group aria-label="Fare" [(value)]="fare" hideRadioButton>
  <df-card-radio value="light">
    <df-card-header>Light</df-card-header>
    <df-card-body>
      <df-card-caption>Cabin bag only.</df-card-caption>
    </df-card-body>
  </df-card-radio>
  <df-card-radio value="flex">
    <df-card-header>Flex</df-card-header>
    <df-card-body>
      <df-card-caption>Cabin bag and refundable ticket.</df-card-caption>
    </df-card-body>
  </df-card-radio>
</df-card-radio-group>
```

Each choice needs its own accessible name. `df-card-header` supplies it, including any nested subtitle, and
`df-card-caption` supplies an optional description. Without a header, provide `aria-label` or `aria-labelledby`
on the card. A group label does not name its choices, and body text is not a fallback.
`aria-label` takes precedence over `aria-labelledby`, which overrides the header association.
A standalone checkbox can also be named by an associated `df-label`, using `[for]="card"` with a
`<df-card-checkbox #card>...</df-card-checkbox>` template reference.

### API reference

| Component                                                              | Inputs                                                                                                                   | Events / methods                            |
| ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------- |
| `df-card`                                                              | `borderless`                                                                                                             | None                                        |
| `button[dfCardButton]`                                                 | `borderless`, `type`, `disabled`                                                                                         | Native `(click)`                            |
| `a[dfCardLink]`                                                        | `borderless`, `disabled`, `tabindex`                                                                                     | Native navigation                           |
| `df-card-checkbox`                                                     | `checked`, `borderless`, `hideCheckboxButton`, form inputs, `aria-label`, `aria-labelledby`                              | `checkedChange`, `touch`, `focus(options?)` |
| `df-card-checkbox-group`                                               | `value`, `hideCheckboxButton`, form inputs, inherited `size` (no visual effect)                                          | `valueChange`, `touch`                      |
| `df-card-radio`                                                        | Required `value`, `id`, `disabled`, `borderless`, `hideRadioButton`, `aria-label`, `aria-labelledby`, `aria-describedby` | `focus(options?)`                           |
| `df-card-radio-group`                                                  | `value`, `name`, `hideRadioButton`, form inputs                                                                          | `valueChange`, `touch`, `focus(options?)`   |
| `df-card-header`, `df-card-caption`                                    | `id` (generated by default)                                                                                              | None                                        |
| `df-card-body`, `df-card-subtitle`, `df-card-actions`, `df-card-group` | None                                                                                                                     | None                                        |
| `dfCardMedia`                                                          | `withPadding`                                                                                                            | None                                        |

Form inputs are `id`, `disabled`, `required`, `alwaysShowInvalid` and `aria-describedby`; they retain the ordinary
checkbox/radio form behavior. `checked` defaults to `false`, radio group `value` to `undefined`, and checkbox group
`value` to `{}`. `borderless`, `disabled` and group hide inputs default to `false`; card hide inputs default to
`undefined` and inherit as described above.

## Notes

Checkbox and radio cards show validation feedback through form-field errors. Invalid cards retain their regular borders.

## ADR

A button card is the native button itself, styled as a card. It reuses the `type` and `disabled` handling of `dfButton`.
Choice wrappers own the native input and the full-card label, and an inner `df-card` supplies the shared presentation.
`df-card-group` joins its direct static, button, checkbox and radio cards. A choice card squares the corners of its
inner `df-card`, so the group nests inside the choice group, which keeps owning the form value.

Button names come from native phrasing content unless overridden. Choice names and descriptions use the associations
above. Button and choice cards are a single interaction, so they cannot contain independent controls. Choice
presentation disables pointer events so the full-card interaction owns the hit area, and only the native choice input
turns them back on.

## Future work

Agree on the visual treatment for validation on checkbox and radio cards.
