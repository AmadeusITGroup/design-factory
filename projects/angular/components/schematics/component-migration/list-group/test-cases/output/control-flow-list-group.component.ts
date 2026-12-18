import { Component } from '@angular/core';
import { DfListGroup, DfListGroupItem, DfListGroupItemButton, DfListGroupItemLink } from '@design-factory/angular/list-group';

@Component({
  selector: 'app-control-flow-list-group',
  template: `
    <!-- TODO(df-migration list-group.review): This list group was migrated automatically. Verify structure, spacing, and item states. Items that kept their legacy list-group-item markup lost the Bootstrap list group variables and render unstyled until they are migrated. -->
    <ul dfListGroup>
      @for (item of items; track item.id) {
        <!-- TODO(df-migration list-group.static-active): This static item has an active state, but a static dfListGroupItem has no active input. Turn the row into a button or link item and use [active] (or routerLinkActive) instead. -->
        <li [class.active]="item.active" dfListGroupItem>{{ item.label }}</li>
      }
      @if (show) {
        <!-- TODO(df-migration list-group.static-disabled): This static item has a disabled state, but a static dfListGroupItem has no disabled input. Turn the row into a button or link item and use disabled/[disabled], or remove the state. -->
        <li class="disabled" dfListGroupItem>Conditional disabled</li>
      }
    </ul>

    <!-- TODO(df-migration list-group.review): This list group was migrated automatically. Verify structure, spacing, and item states. Items that kept their legacy list-group-item markup lost the Bootstrap list group variables and render unstyled until they are migrated. -->
    <div dfListGroup>
      <a *ngFor="let link of links" [routerLink]="link.url" routerLinkActive="df-active" dfListGroupItem ariaCurrentWhenActive="page">{{
        link.label
      }}</a>
      <button *ngIf="show" dfListGroupItem active>Conditional active</button>
    </div>

    @for (group of groups; track group.id) {
      <!-- TODO(df-migration list-group.review): This list group was migrated automatically. Verify structure, spacing, and item states. Items that kept their legacy list-group-item markup lost the Bootstrap list group variables and render unstyled until they are migrated. -->
      <ul dfListGroup>
        <li dfListGroupItem>{{ group.label }}</li>
      </ul>
    }

    @if (show) {
      <!-- TODO(df-migration list-group.review): This list group was migrated automatically. Verify structure, spacing, and item states. Items that kept their legacy list-group-item markup lost the Bootstrap list group variables and render unstyled until they are migrated. -->
      <ul dfListGroup borderless>
        <li dfListGroupItem>Conditional group</li>
      </ul>
    }
  `,
  imports: [DfListGroup, DfListGroupItem, DfListGroupItemButton, DfListGroupItemLink]
})
export class ControlFlowListGroupComponent {
  groups = [{ id: 1, label: 'Group' }];
  items = [{ id: 1, label: 'Item', active: false }];
  links = [{ url: '/home', label: 'Home' }];
  show = true;
}
