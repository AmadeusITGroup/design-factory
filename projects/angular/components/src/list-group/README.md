# List group

## API

Import all list group parts from `@design-factory/angular/list-group`.
A list group is a presentational column of rows. It keeps the native elements you choose: `ul`, `ol` or `div` for the
group, and `li`, `div`, `button` or `a` for the items. It provides borders, separators, states and the accessibility
plumbing of buttons and links, but adds no role, selection model or arrow-key navigation. It has a single medium
density. Set `borderless` to switch from the Basic appearance to No Border.

```html
<ul dfListGroup>
  <li dfListGroupItem>Static item</li>
</ul>
```

### Static list

Use `ul` or `ol` with `li` items when the content is a collection. The group sets `role="list"` on `ul` and `ol`
hosts, because `list-style: none` makes Safari and VoiceOver drop list semantics. A static `role` set on the group is
kept instead. A static item has no hover, active or disabled styling. It can contain independent controls.

```html
<ul dfListGroup aria-label="Passengers">
  @for (passenger of passengers(); track passenger.id) {
  <li dfListGroupItem>{{ passenger.name }}</li>
  }
</ul>
```

`borderless` removes the outer border and radius and keeps the separators and inline padding. Use it to place a list
edge-to-edge in a container such as a card.

```html
<df-card>
  <df-card-header><h3>Payment</h3></df-card-header>
  <ul dfListGroup borderless>
    <li dfListGroupItem>Card ending 4242</li>
    <li dfListGroupItem>Paid on 12 March</li>
  </ul>
</df-card>
```

A `div` group has no role. To label it, add `role="group"` with `aria-label` or `aria-labelledby`; the group keeps
this static role. A `div` item does not add list semantics.

### Button items

Add `dfListGroupItem` to a native `<button>` for actions or selection. Its `type` defaults to `button`, and `disabled`
is the native attribute. `active` displays the item as current and sets `aria-current="true"`. The group does not
enforce a single active item: you own the state.

```html
<div dfListGroup role="group" aria-label="Agents">
  @for (agent of agents(); track agent.id) {
  <button dfListGroupItem [active]="agent.id === selectedId()" (click)="selectedId.set(agent.id)">
    {{ agent.name }}
  </button>
  }
</div>
```

In a `ul` group, keep the `li` wrappers: `<ul dfListGroup><li><button dfListGroupItem>`. A `div` group of buttons
exposes the buttons but not the item count.

### Link items

Use button items for actions and selection. Link items use a native `<a dfListGroupItem>` and take their destination
from `href` or `routerLink`.

A disabled link item gets `aria-disabled="true"` and `tabindex="-1"`. Click and Enter are blocked, so `routerLink` does
not navigate. The `href` is left intact. Links to external `href`s keep the external-link icon of the global link
styles.

### Structured items

Add `df-list-group-item-content` to lay any item out as a row. Content placed before it is the leading slot, for
example an icon. A `df-list-group-item-trailing` placed after it is the trailing slot, for dates, badges, status or
counters. Inside the content, `df-list-group-item-title` holds the primary text and `df-list-group-item-description`
the smaller, muted secondary text. Without a content part, an item stays a plain block, so inline text is unaffected.

Trailing content aligns to the top by default. Add `centered` to `df-list-group-item-trailing` to center it vertically.

```html
<div dfListGroup role="group" aria-label="Endpoints">
  @for (endpoint of endpoints(); track endpoint.id) {
  <button dfListGroupItem [active]="endpoint === selected()" (click)="selected.set(endpoint)">
    <df-icon class="fa-light fa-plug" />
    <df-list-group-item-content>
      <df-list-group-item-title>{{ endpoint.name }}</df-list-group-item-title>
      <df-list-group-item-description>{{ endpoint.path }}</df-list-group-item-description>
    </df-list-group-item-content>
    <df-list-group-item-trailing><df-badge type="info">{{ endpoint.method }}</df-badge></df-list-group-item-trailing>
  </button>
  }
</div>
```

Button and link items are a single interaction: do not nest links, buttons or inputs inside them. A row with its own
actions is a static item holding separate controls in its trailing slot.

```html
<ul dfListGroup aria-label="Auditors">
  @for (auditor of auditors(); track auditor.id) {
  <li dfListGroupItem>
    <df-list-group-item-content>
      <df-list-group-item-title>{{ auditor.name }}</df-list-group-item-title>
      <df-list-group-item-description>{{ auditor.role }}</df-list-group-item-description>
    </df-list-group-item-content>
    <df-list-group-item-trailing centered>
      {{ auditor.lastUpdated | date }}
      <button dfIconButton appearance="text" [attr.aria-label]="'Remove ' + auditor.name" (click)="remove(auditor)">
        <df-icon class="fa-light fa-trash" />
      </button>
    </df-list-group-item-trailing>
  </li>
  }
</ul>
```

The title is not a heading. Titles and descriptions wrap, and truncation is up to you. A static item may put a
heading inside its title, but button and link items only accept phrasing content. Leading images must be decorative
(`alt=""`); `df-icon` is already hidden from assistive technologies.

### API reference

| Selector                                                                                   | Inputs                           | Events / methods |
| ------------------------------------------------------------------------------------------ | -------------------------------- | ---------------- |
| `ul[dfListGroup]`, `ol[dfListGroup]`, `div[dfListGroup]`                                   | `borderless`                     | None             |
| `li[dfListGroupItem]`, `div[dfListGroupItem]`                                              | None                             | None             |
| `button[dfListGroupItem]`                                                                  | `active`, `type`, `disabled`     | Native `(click)` |
| `a[dfListGroupItem]`                                                                       | `active`, `disabled`, `tabindex` | Native link      |
| `df-list-group-item-content`, `df-list-group-item-title`, `df-list-group-item-description` | None                             | None             |
| `df-list-group-item-trailing`                                                              | `centered`                       | None             |

`borderless`, `active`, `disabled` and `centered` default to `false`, and `type` defaults to `'button'`. The classes are
`DfListGroup`, `DfListGroupItem`, `DfListGroupItemButton`, `DfListGroupItemLink`, `DfListGroupItemContent`,
`DfListGroupItemTitle`, `DfListGroupItemDescription` and `DfListGroupItemTrailing`. Import only the parts you use.

Host classes: `df-list-group` and `df-list-group-borderless` on the group; `df-list-group-item` on every item;
`df-list-group-item-action` on button and link items; `df-active` on active items; `df-list-group-item-structured` on
items that contain a content part.

## Migration

Run `ng generate @design-factory/angular:migrate-list-group --project <project>` for supported mechanical
conversions. The schematic adds the required standalone imports and migrates a group even when some of its items are
unsupported: those items keep their legacy markup (mixing legacy and wrapped styles inside the group) with a targeted
TODO. Complex cases get AI TODOs, and group-level blockers (listbox, non-list hosts, horizontal or numbered variants)
are marked `[human]` without changing the group. Recognizable rich rows (title and description, trailing badge or
date) are converted to structured parts; other rich rows get a `structured-content` TODO. Groups in skip links
containers are migrated like any other group, with a `[human]` TODO to verify focus and visibility. Use the generated
`.df-migration/list-group/guide.md` for the second pass.

| Legacy                                                         | Wrapped list group                                          |
| -------------------------------------------------------------- | ----------------------------------------------------------- |
| `ul.list-group`, `ol.list-group`, `div.list-group`             | `ul`, `ol` or `div` with `dfListGroup`                      |
| `li.list-group-item`, `div.list-group-item` (static)           | `li` or `div` with `dfListGroupItem`                        |
| `button.list-group-item.list-group-item-action`                | `button[dfListGroupItem]`                                   |
| `a.list-group-item` with `href` or `routerLink`                | `a[dfListGroupItem]`                                        |
| `.list-group-flush`                                            | `borderless`                                                |
| `.df-list-group-sm`, `.df-list-group-lg`                       | Removed: medium is the only density                         |
| `[class.active]` + `[attr.aria-current]` on a button or link   | `[active]`                                                  |
| `routerLinkActive="active"`                                    | `routerLinkActive="df-active" ariaCurrentWhenActive="page"` |
| Bound `[routerLinkActive]` on a link                           | AI TODO: replace `active` with `df-active` if applied       |
| `.disabled` + `aria-disabled` + `tabindex="-1"` on a link      | `disabled`                                                  |
| `a` without a real `href` (`javascript:void(0)`) + `(click)`   | AI TODO: should become `button[dfListGroupItem]`            |
| `(click)` or `role="button"` on `li` / `div`                   | AI TODO: `button[dfListGroupItem]` inside the row           |
| `.list-group-item-action` on a static element                  | Static item, class dropped                                  |
| `d-flex` title / `small` secondary text, badges aligned at end | Structured item parts                                       |

Behavior changes:

- Button items get `type="button"` by default, so they no longer submit an enclosing form.
- Active items get `aria-current`: `"true"` on buttons, `"page"` on links. Remove manual `aria-current` bindings.
- The active class is `df-active`, not `active`.
- The DOM uses `df-` classes only. Global, DOM or `::ng-deep` overrides on `.list-group*` classes (for example
  `px-0`, `border-0` or `rounded-0` on items) no longer apply: review them against the Basic and No Border styling and
  target the new classes.
- Disabled links leave the tab order and do not navigate.

Visual changes: items are 2px taller (12px block padding), the group clips its items instead of rounding the first
and last items, and disabled links use the regular separator color.

Not covered (group left unchanged): `role="listbox"` lists, horizontal and numbered variants, and `.list-group` on
non-list hosts (`mat-tree`, virtual scroll, custom elements). Items with checkbox or radio rows, keyboard handlers or
contextual colors (`list-group-item-*`) stay legacy inside a migrated group. The legacy `.list-group*` styles stay
available in `@design-factory/styles`.

## Notes

- A label on a role-less `div` group is ignored: add `role="group"` with it. `ul` and `ol` groups already have
  `role="list"`.
- The active state is not color only: active items are bold. A disabled item shows the disabled style even when it is
  active.
- On active and pressed button and link items, the description uses the item color instead of the muted
  color, to keep enough contrast.
- Empty and loading states, pagination and virtualization are not handled: compose them around the group.

## ADR

- **Attribute selectors, not `<df-list-group>`.** A custom element between `ul` and `li` breaks list semantics, and
  consumers need `ul`, `ol` and `div` groups.
- **One `dfListGroupItem` name for every item kind**, as `dfDropdownItem` does: the host element decides the behavior.
- **Button and link items reuse `ɵDfButtonHost`**, as `button[dfCardButton]` and `a[dfCardLink]` do, for the default
  `type`, native `disabled` and the disabled link behavior. There is no headless core layer.
- **Semantic-neutral.** The group adds no `listbox`, `menu` or `tablist` role, no roving focus, no arrow keys, no
  selection model and no form value. Keyboard support is native: each button or link is a Tab stop.
- **Fixed `aria-current` values.** Buttons use `"true"` and links `"page"`; there is no configurable value and no
  `aria-pressed`.
- **Only the group loads the shared styles.** Items are directives, so they are styled only inside a group.
- **The content part toggles the structured layout.** `df-list-group-item-content` sets
  `df-list-group-item-structured` on its parent item through the internal `ɵDfListGroupItemStructure` host directive,
  without `:has()`. The directive is exported only because the library build requires public host directives.
- **One density, no separator-free variant.** Override the separator styles in your application if needed.
