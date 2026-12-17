import { Component } from '@angular/core';

const SHARED_IMPORTS = [] as const;

@Component({
  selector: 'app-indirect-list-group',
  template: `
    <!-- TODO(df-migration list-group.review): This list group was migrated automatically. Verify structure, spacing, and item states. Items that kept their legacy list-group-item markup lost the Bootstrap list group variables and render unstyled until they are migrated. -->
    <ul dfListGroup>
      <li dfListGroupItem>Static</li>
    </ul>
  `,
  // TODO(df-migration list-group.indirect-component-imports): Component imports use an indirect value. Add DfListGroup, DfListGroupItem, DfListGroupItemButton, DfListGroupItemLink, and the DfListGroupItemContent/Title/Description/Trailing parts as needed after verifying that imports value.
  imports: SHARED_IMPORTS
})
export class IndirectListGroupComponent {}
