---
order: 2
---

# Basic usage

Import the list group parts from `@design-factory/angular/list-group`.

Use `ul` or `ol` with `li` items for a collection. The list group restores the native list role when needed and keeps
the native document structure for assistive technologies.

```angular-html
<ul dfListGroup aria-label="Passengers">
  @for (passenger of passengers; track passenger.id) {
    <li dfListGroupItem>{{ passenger.name }}</li>
  }
</ul>
```

Use `div[dfListGroup]` for a grouped collection of interactive items rather than a semantic list. Give it
`role="group"` and an accessible name.

```angular-html
<div dfListGroup role="group" aria-label="Endpoints">
  <button dfListGroupItem>Flights</button>
  <button dfListGroupItem>Hotels</button>
</div>
```

# Borderless

Set `borderless` to remove the outer border and rounded corners while preserving separators and item padding. Use
this variant in a container such as a card or side panel that already defines its boundaries.

```angular-html
<df-card>
  <df-card-header>
    <h3>Payment methods</h3>
  </df-card-header>
  <ul dfListGroup borderless>
    <li dfListGroupItem>Personal card</li>
    <li dfListGroupItem>Company card</li>
  </ul>
</df-card>
```

# Buttons

Add `dfListGroupItem` to a native `button` for an action or selection. The directive defaults `type` to `button` and
binds `disabled` to the native disabled state.

Use `active` for the persistent current item. It adds the active visual state and sets `aria-current="true"`. The
component does not enforce a single active item or manage selection state.

```angular-html
<div dfListGroup role="group" aria-label="Agents">
  @for (agent of agents; track agent.id) {
    <button dfListGroupItem [active]="agent.id === selectedAgentId" (click)="selectAgent(agent)">
      {{ agent.name }}
    </button>
  }
</div>
```

In a `ul` or `ol` group, keep the `li` wrapper around an interactive item:

```angular-html
<ul dfListGroup aria-label="Actions">
  <li>
    <button dfListGroupItem type="button">Edit</button>
  </li>
</ul>
```

# Links

Use `a[dfListGroupItem]` for navigation. It supports `href` and Angular `routerLink`.

```angular-html
<div dfListGroup role="group" aria-label="Settings">
  <a dfListGroupItem routerLink="/profile">Profile</a>
  <a dfListGroupItem routerLink="/notifications">Notifications</a>
</div>
```

Set `active` on a link to mark it as current. It sets `aria-current="page"`.

With Angular routing, `routerLinkActive="df-active" ariaCurrentWhenActive="page"` may be more appropriate than
`active`. Do not combine both approaches on the same link.

```angular-html
<a dfListGroupItem routerLink="/payments" routerLinkActive="df-active" ariaCurrentWhenActive="page"> Payments </a>
```

Set `disabled` on a link to keep its destination in the markup but remove it from keyboard navigation and block pointer
and Enter activation.

# Structured items

Use `df-list-group-item-content` to create a two-level text layout. Put a leading icon or image before the content and
place supporting information or controls in `df-list-group-item-trailing`.

```angular-html
<div dfListGroup role="group" aria-label="Endpoints">
  @for (endpoint of endpoints; track endpoint.path) {
    <button dfListGroupItem [active]="endpoint.path === selectedPath" (click)="selectEndpoint(endpoint)">
      <df-icon class="fa-light fa-plug" />
      <df-list-group-item-content>
        <df-list-group-item-title>{{ endpoint.name }}</df-list-group-item-title>
        <df-list-group-item-description>{{ endpoint.path }}</df-list-group-item-description>
      </df-list-group-item-content>
      <df-list-group-item-trailing>
        <df-badge type="info">{{ endpoint.method }}</df-badge>
      </df-list-group-item-trailing>
    </button>
  }
</div>
```

- `df-list-group-item-title` contains the primary text.
- `df-list-group-item-description` contains supporting text.
- `df-list-group-item-trailing` contains metadata or, for static items only, independent actions.

The title is not a heading. If a static item needs a heading, place it inside the title. Titles and descriptions wrap
by default. If an application truncates them, it must provide the full text another way.

# Static items with controls

Use static `li` or `div` items for rows that contain independent controls. Do not nest links, buttons or inputs inside
a button or link list-group item.

```angular-html
<ul dfListGroup aria-label="Auditors">
  @for (auditor of auditors; track auditor.id) {
    <li dfListGroupItem>
      <df-list-group-item-content>
        <df-list-group-item-title>{{ auditor.name }}</df-list-group-item-title>
        <df-list-group-item-description>{{ auditor.role }}</df-list-group-item-description>
      </df-list-group-item-content>
      <df-list-group-item-trailing>
        {{ auditor.lastUpdated | date }}
        <button
          dfIconButton
          appearance="text"
          [attr.aria-label]="'Remove ' + auditor.name"
          (click)="removeAuditor(auditor)"
        >
          <df-icon class="fa-light fa-trash" />
        </button>
      </df-list-group-item-trailing>
    </li>
  }
</ul>
```

# API

| Selector                                                 | Input                            | Behavior                                         |
| -------------------------------------------------------- | -------------------------------- | ------------------------------------------------ |
| `ul[dfListGroup]`, `ol[dfListGroup]`, `div[dfListGroup]` | `borderless`                     | Defines the list group container.                |
| `li[dfListGroupItem]`, `div[dfListGroupItem]`            | None                             | Creates a static item that can contain controls. |
| `button[dfListGroupItem]`                                | `active`, `type`, `disabled`     | Creates an action or selection item.             |
| `a[dfListGroupItem]`                                     | `active`, `disabled`, `tabindex` | Creates a navigation item.                       |
| `df-list-group-item-content`                             | None                             | Creates the structured text area.                |
| `df-list-group-item-title`                               | None                             | Holds primary text.                              |
| `df-list-group-item-description`                         | None                             | Holds secondary text.                            |
| `df-list-group-item-trailing`                            | None                             | Holds metadata or static-item controls.          |

`borderless`, `active` and `disabled` default to `false`. `type` defaults to `button`.
