import { Component } from '@angular/core';
import { DfListGroup, DfListGroupItem, DfListGroupItemButton, DfListGroupItemLink } from '@design-factory/angular/list-group';

@Component({
  selector: 'app-states-list-group',
  template: `
    <!-- TODO(df-migration list-group.review): This list group was migrated automatically. Verify structure, spacing, and item states. Items that kept their legacy list-group-item markup lost the Bootstrap list group variables and render unstyled until they are migrated. -->
    <div dfListGroup>
      <button dfListGroupItem active>Static active</button>
      <button dfListGroupItem [active]="isActive">
        Bound active
      </button>
      <button dfListGroupItem [disabled]="busy">Bound disabled</button>
      <button dfListGroupItem active>Current without active</button>
      <button dfListGroupItem disabled>Static disabled class</button>
      <button disabled dfListGroupItem>Native disabled</button>
    </div>

    <!-- TODO(df-migration list-group.review): This list group was migrated automatically. Verify structure, spacing, and item states. Items that kept their legacy list-group-item markup lost the Bootstrap list group variables and render unstyled until they are migrated. -->
    <div dfListGroup>
      <a href="/home" dfListGroupItem>Plain link</a>
      <a href="/home" dfListGroupItem active>Active link</a>
      <a href="/home" dfListGroupItem [active]="isActive"
        >Bound active link</a
      >
      <a href="/home" dfListGroupItem active>Current link without active</a>
      <a href="/home" dfListGroupItem>Not current link</a>
      <!-- TODO(df-migration list-group.aria-current): aria-current is set without an active state, but dfListGroupItem owns aria-current through [active] (button: "true", link: "page"). Replace it with [active] when it marks the current item, or review the design if another token (step, location...) is required. -->
      <a href="/step" aria-current="step" dfListGroupItem>Step link</a>
      <!-- TODO(df-migration list-group.aria-current): aria-current is set without an active state, but dfListGroupItem owns aria-current through [active] (button: "true", link: "page"). Replace it with [active] when it marks the current item, or review the design if another token (step, location...) is required. -->
      <a href="/home" [attr.aria-current]="cur ? 'page' : null" dfListGroupItem>Bound current link</a>
      <a routerLink="/home" routerLinkActive="df-active" dfListGroupItem ariaCurrentWhenActive="page">Router link</a>
      <a routerLink="/home" routerLinkActive="df-active" ariaCurrentWhenActive="location" dfListGroupItem
        >Router link with aria</a
      >
      <a routerLink="/home" routerLinkActive="df-active fw-bold" dfListGroupItem ariaCurrentWhenActive="page">Router link with classes</a>
      <a routerLink="/home" routerLinkActive="selected" dfListGroupItem>Router link without active</a>
      <!-- TODO(df-migration list-group.router-link-active): routerLinkActive is bound, so its classes were not migrated. If it applies the legacy active class, replace active with df-active and add ariaCurrentWhenActive="page". -->
      <a routerLink="/home" [routerLinkActive]="['active']" dfListGroupItem>Bound router link</a>
      <!-- TODO(df-migration list-group.router-link-active): routerLinkActive is bound, so its classes were not migrated. If it applies the legacy active class, replace active with df-active and add ariaCurrentWhenActive="page". -->
      <a routerLink="/home" [routerLinkActive]="activeClass" dfListGroupItem>Variable router link</a>
      <a href="/home" dfListGroupItem disabled>Disabled link</a>
      <a
        href="/home"
        dfListGroupItem
        [active]="isActive"
        [disabled]="busy"
        >Bound disabled link</a
      >
      <!-- TODO(df-migration list-group.nested-interactive): This item is now a native button or link host and contains interactive elements. Nested interactive content is invalid; restructure the row. -->
      <a href="/home" dfListGroupItem>Link <button type="button" (click)="go()">Remove</button></a>
    </div>

    <!-- TODO(df-migration list-group.review): This list group was migrated automatically. Verify structure, spacing, and item states. Items that kept their legacy list-group-item markup lost the Bootstrap list group variables and render unstyled until they are migrated. -->
    <ul dfListGroup>
      <!-- TODO(df-migration list-group.static-active): This static item has an active state, but a static dfListGroupItem has no active input. Turn the row into a button or link item and use [active] (or routerLinkActive) instead. -->
      <li class="active" dfListGroupItem>Static active</li>
      <!-- TODO(df-migration list-group.static-active): This static item has an active state, but a static dfListGroupItem has no active input. Turn the row into a button or link item and use [active] (or routerLinkActive) instead. -->
      <li [class.active]="isActive" dfListGroupItem>Bound static active</li>
      <!-- TODO(df-migration list-group.dynamic-classes): This item classes are bound dynamically ([ngClass]/[class]/[class.*]) and cannot be migrated automatically. Replace them manually with dfListGroupItem; see guide. -->
      <!-- TODO(df-migration list-group.dynamic-active): The active state of this item is set through [ngClass]/[class]. Replace it with [active] on a button or link item (or routerLinkActive="df-active" ariaCurrentWhenActive="page"). -->
      <li class="list-group-item" [ngClass]="{ active: isActive }">Dynamic active</li>
      <!-- TODO(df-migration list-group.dynamic-classes): This item classes are bound dynamically ([ngClass]/[class]/[class.*]) and cannot be migrated automatically. Replace them manually with dfListGroupItem; see guide. -->
      <li class="list-group-item" [ngClass]="itemClass">Dynamic other</li>
      <!-- TODO(df-migration list-group.static-disabled): This static item has a disabled state, but a static dfListGroupItem has no disabled input. Turn the row into a button or link item and use disabled/[disabled], or remove the state. -->
      <li class="disabled" dfListGroupItem>Static disabled</li>
      <!-- TODO(df-migration list-group.static-disabled): This static item has a disabled state, but a static dfListGroupItem has no disabled input. Turn the row into a button or link item and use disabled/[disabled], or remove the state. -->
      <li [class.disabled]="busy" dfListGroupItem>Bound static disabled</li>
    </ul>
  `,
  imports: [DfListGroup, DfListGroupItem, DfListGroupItemButton, DfListGroupItemLink]
})
export class StatesListGroupComponent {
  activeClass = 'active';
  busy = false;
  cur = false;
  isActive = false;
  itemClass = 'x';
  go() {}
}
