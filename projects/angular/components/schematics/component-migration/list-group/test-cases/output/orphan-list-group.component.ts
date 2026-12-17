import { Component } from '@angular/core';
import { DfListGroupItem } from '@design-factory/angular/list-group';

@Component({
  selector: 'app-orphan-list-group',
  template: `
    <!-- TODO(df-migration list-group.orphan-item): This list group item is not inside a list group in this template; its group is usually in a parent template. Find that group and make sure it is migrated to dfListGroup too; see guide. -->
    <li dfListGroupItem>Item rendered inside a parent group</li>

    @for (row of rows; track row) {
      <!-- TODO(df-migration list-group.orphan-item): This list group item is not inside a list group in this template; its group is usually in a parent template. Find that group and make sure it is migrated to dfListGroup too; see guide. -->
      <!-- TODO(df-migration list-group.structured-content): This row uses layout utilities that cannot be converted automatically. Rebuild it with df-list-group-item-content (title, description) and df-list-group-item-trailing; see guide. -->
      <div class="d-flex" dfListGroupItem>
        {{ row }}
        <!-- TODO(df-migration list-group.nested-item): This list-group-item is nested inside another list group item and was kept. It usually only borrows item padding or borders: remove the class or replace it with utilities. Leave this TODO if the intent is unclear; see guide. -->
        <span class="list-group-item">Nested orphan</span>
      </div>
    }

    <!-- TODO(df-migration list-group.layout-variant): [human] Horizontal or numbered list groups have no dfListGroup equivalent. Reassess the layout and migrate manually. -->
    <ul class="list-group-numbered">
      <li class="list-group-item">Numbered</li>
    </ul>

    <ul dfListGroup>
      <li dfListGroupItem>Migrated</li>
      <li class="list-group-item" (click)="go()">Kept by a previous run</li>
    </ul>

    <!-- TODO(df-migration list-group.orphan-item): This list group item is not inside a list group in this template; its group is usually in a parent template. Find that group and make sure it is migrated to dfListGroup too; see guide. -->
    <!-- TODO(df-migration list-group.utility-overrides): Spacing/border utilities (px-0, p-0, border-0, rounded-0) were kept on the list group or its items. Verify they are still needed with dfListGroup, and prefer borderless where applicable. -->
    <div class="container-fluid border-0 {{ dark ? 'bg-light' : '' }}" dfListGroupItem>Interpolated class</div>
    <!-- TODO(df-migration list-group.orphan-item): This list group item is not inside a list group in this template; its group is usually in a parent template. Find that group and make sure it is migrated to dfListGroup too; see guide. -->
    <!-- TODO(df-migration list-group.dynamic-classes): This item classes are bound dynamically ([ngClass]/[class]/[class.*]) and cannot be migrated automatically. Replace them manually with dfListGroupItem; see guide. -->
    <div [ngClass]="{ 'list-group-item': dark }">Bound class</div>
    <!-- TODO(df-migration list-group.orphan-item): This list group item is not inside a list group in this template; its group is usually in a parent template. Find that group and make sure it is migrated to dfListGroup too; see guide. -->
    <!-- TODO(df-migration list-group.dynamic-classes): This item classes are bound dynamically ([ngClass]/[class]/[class.*]) and cannot be migrated automatically. Replace them manually with dfListGroupItem; see guide. -->
    <div [class.list-group-item]="dark">Class binding</div>
  `,
  imports: [DfListGroupItem]
})
export class OrphanListGroupComponent {
  rows = ['One'];
  dark = false;
  go() {}
}
