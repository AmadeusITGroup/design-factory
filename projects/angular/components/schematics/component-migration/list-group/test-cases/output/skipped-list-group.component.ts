import { Component } from '@angular/core';
import { DfListGroup, DfListGroupItem } from '@design-factory/angular/list-group';

@Component({
  selector: 'app-skipped-list-group',
  template: `
    <!-- TODO(df-migration list-group.listbox): [human] This list group is used as a listbox (role="listbox"/aria-selected). dfListGroup has no selection semantics; migrate manually or use a dedicated selection component. -->
    <ul class="list-group" role="listbox">
      <li class="list-group-item" role="option" aria-selected="true">One</li>
    </ul>

    <!-- TODO(df-migration list-group.listbox): [human] This list group is used as a listbox (role="listbox"/aria-selected). dfListGroup has no selection semantics; migrate manually or use a dedicated selection component. -->
    <ul class="list-group">
      <li class="list-group-item" [attr.aria-selected]="selected">One</li>
    </ul>

    <!-- TODO(df-migration list-group.custom-host): The list-group class is applied to a host that is not a ul, ol, or div (custom element, tree, virtual scroll). dfListGroup only supports native list hosts: migrate when the intent is clear (see guide), otherwise leave this TODO. -->
    <mat-tree class="list-group">
      <li class="list-group-item">Node</li>
    </mat-tree>

    <!-- TODO(df-migration list-group.layout-variant): [human] Horizontal or numbered list groups have no dfListGroup equivalent. Reassess the layout and migrate manually. -->
    <ul class="list-group list-group-horizontal">
      <li class="list-group-item">One</li>
    </ul>

    <!-- TODO(df-migration list-group.layout-variant): [human] Horizontal or numbered list groups have no dfListGroup equivalent. Reassess the layout and migrate manually. -->
    <ol class="list-group list-group-numbered">
      <li class="list-group-item">One</li>
    </ol>

    <!-- TODO(df-migration list-group.dynamic-classes): The list group classes are bound dynamically ([ngClass]/[class]/[class.*]) and cannot be migrated automatically. Replace them manually with dfListGroup; see guide. -->
    <ul class="list-group" [ngClass]="groupClass">
      <li class="list-group-item">One</li>
    </ul>

    <!-- TODO(df-migration list-group.review): This list group was migrated automatically. Verify structure, spacing, and item states. Items that kept their legacy list-group-item markup lost the Bootstrap list group variables and render unstyled until they are migrated. -->
    <ul dfListGroup>
      <li dfListGroupItem>
        Outer
        <!-- TODO(df-migration list-group.layout-variant): [human] Horizontal or numbered list groups have no dfListGroup equivalent. Reassess the layout and migrate manually. -->
        <ul class="list-group list-group-horizontal">
          <li class="list-group-item">Inner</li>
        </ul>
      </li>
    </ul>
  `,
  imports: [DfListGroup, DfListGroupItem]
})
export class SkippedListGroupComponent {
  selected = true;
  groupClass = 'x';
}
