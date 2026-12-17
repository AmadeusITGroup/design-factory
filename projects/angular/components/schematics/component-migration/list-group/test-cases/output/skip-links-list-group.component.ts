import { Component } from '@angular/core';
import { DfListGroup, DfListGroupItemLink } from '@design-factory/angular/list-group';

@Component({
  selector: 'app-skip-links-list-group',
  template: `
    <div class="df-skip-links position-fixed">
      <!-- TODO(df-migration list-group.review): This list group was migrated automatically. Verify structure, spacing, and item states. Items that kept their legacy list-group-item markup lost the Bootstrap list group variables and render unstyled until they are migrated. -->
      <!-- TODO(df-migration list-group.skip-links): [human] This list group is part of the skip links feature. It was migrated like any other group, but the legacy skip links focus/visibility styling no longer applies. Verify that the links are hidden until focused and remain keyboard accessible. -->
      <div class="df-skip-links-wrap" dfListGroup borderless>
        <a href="#main" dfListGroupItem>Skip to main</a>
      </div>
    </div>
  `,
  imports: [DfListGroup, DfListGroupItemLink]
})
export class SkipLinksListGroupComponent {}
