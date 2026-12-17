import { Component } from '@angular/core';
import { DfListGroup, DfListGroupItem } from '@design-factory/angular/list-group';

@Component({
  selector: 'app-styles-list-group',
  template: `
    <!-- TODO(df-migration list-group.review): This list group was migrated automatically. Verify structure, spacing, and item states. Items that kept their legacy list-group-item markup lost the Bootstrap list group variables and render unstyled until they are migrated. -->
    <ul dfListGroup>
      <li dfListGroupItem>One</li>
    </ul>
  `,
  styleUrl: './styles-list-group.component.scss',
  imports: [DfListGroup, DfListGroupItem]
})
export class StylesListGroupComponent {}
