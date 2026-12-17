import { Component } from '@angular/core';
import { DfListGroup, DfListGroupItem, DfListGroupItemButton } from '@design-factory/angular/list-group';

@Component({
  selector: 'app-ai-todos-list-group',
  template: `
    <!-- TODO(df-migration list-group.review): This list group was migrated automatically. Verify structure, spacing, and item states. Items that kept their legacy list-group-item markup lost the Bootstrap list group variables and render unstyled until they are migrated. -->
    <!-- TODO(df-migration list-group.utility-overrides): Spacing/border utilities (px-0, p-0, border-0, rounded-0) were kept on the list group or its items. Verify they are still needed with dfListGroup, and prefer borderless where applicable. -->
    <ul class="border-0" dfListGroup>
      <li dfListGroupItem>Static</li>
    </ul>

    <!-- TODO(df-migration list-group.review): This list group was migrated automatically. Verify structure, spacing, and item states. Items that kept their legacy list-group-item markup lost the Bootstrap list group variables and render unstyled until they are migrated. -->
    <!-- TODO(df-migration list-group.utility-overrides): Spacing/border utilities (px-0, p-0, border-0, rounded-0) were kept on the list group or its items. Verify they are still needed with dfListGroup, and prefer borderless where applicable. -->
    <ul dfListGroup>
      <!-- TODO(df-migration list-group.placeholder-link): This link has no real href/routerLink. Replace it with a button[dfListGroupItem] (or add a real destination) and migrate the item manually. -->
      <a class="list-group-item" (click)="go()">Placeholder</a>
      <!-- TODO(df-migration list-group.clickable-row): This row has click/role/tabindex behavior on a non-interactive element. Move the action to a button inside the row or use a button[dfListGroupItem], then migrate the item manually. -->
      <li class="list-group-item" (click)="go()">Clickable</li>
      <!-- TODO(df-migration list-group.dynamic-classes): This item classes are bound dynamically ([ngClass]/[class]/[class.*]) and cannot be migrated automatically. Replace them manually with dfListGroupItem; see guide. -->
      <li class="list-group-item" [ngClass]="itemClass">Dynamic</li>
      <li class="rounded-0" dfListGroupItem>Static</li>
      <!-- TODO(df-migration list-group.nested-interactive): This item is now a native button or link host and contains interactive elements. Nested interactive content is invalid; restructure the row. -->
      <button dfListGroupItem>
        Name <button type="button" (click)="go()">Remove</button>
      </button>
    </ul>
  `,
  imports: [DfListGroup, DfListGroupItem, DfListGroupItemButton]
})
export class AiTodosListGroupComponent {
  itemClass = 'x';
  go() {}
}
