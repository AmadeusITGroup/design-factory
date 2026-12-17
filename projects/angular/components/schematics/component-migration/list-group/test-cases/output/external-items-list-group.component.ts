import { Component } from '@angular/core';
import { DfListGroup, DfListGroupItem } from '@design-factory/angular/list-group';

@Component({
  selector: 'app-external-items-list-group',
  template: `
    <!-- TODO(df-migration list-group.review): This list group was migrated automatically. Verify structure, spacing, and item states. Items that kept their legacy list-group-item markup lost the Bootstrap list group variables and render unstyled until they are migrated. -->
    <ul dfListGroup>
      <li dfListGroupItem>Local</li>
      <!-- TODO(df-migration list-group.external-items): This list group child may render list-group-item markup from another template. Legacy items there lost their styling when the group was migrated: check that template and migrate its items; see guide. -->
      <app-row></app-row>
      <li>
        <!-- TODO(df-migration list-group.external-items): This list group child may render list-group-item markup from another template. Legacy items there lost their styling when the group was migrated: check that template and migrate its items; see guide. -->
        <app-row></app-row>
      </li>
      @for (row of rows; track row) {
        <!-- TODO(df-migration list-group.external-items): This list group child may render list-group-item markup from another template. Legacy items there lost their styling when the group was migrated: check that template and migrate its items; see guide. -->
        <app-row [row]="row"></app-row>
      }
      <!-- TODO(df-migration list-group.external-items): This list group child may render list-group-item markup from another template. Legacy items there lost their styling when the group was migrated: check that template and migrate its items; see guide. -->
      <ng-container [ngTemplateOutlet]="rowTemplate"></ng-container>
      <!-- TODO(df-migration list-group.external-items): This list group child may render list-group-item markup from another template. Legacy items there lost their styling when the group was migrated: check that template and migrate its items; see guide. -->
      <ng-content></ng-content>
      <app-wrapper>
        <li dfListGroupItem>Projected</li>
      </app-wrapper>
    </ul>

    <!-- TODO(df-migration list-group.no-items): This list group has no list-group-item in this template, so its items are rendered from another template (child component, ng-content, template outlet) or bound dynamically. It was kept: find the items and migrate the group and its items together; see guide. -->
    <div class="list-group">
      @for (row of rows; track row) {
        <app-row [row]="row"></app-row>
      }
    </div>
  `,
  imports: [DfListGroup, DfListGroupItem]
})
export class ExternalItemsListGroupComponent {
  rows = ['One'];
  rowTemplate = null;
}
