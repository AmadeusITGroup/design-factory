import { DfAlert } from '@design-factory/angular/alert';
import { Component } from '@angular/core';

@Component({
  selector: 'app-collapsible-alert',
  template: `
    <!-- TODO(df-migration alert.review): This alert was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration alert.collapsible-pattern): Legacy collapsible alert markup was not migrated. Convert it to expandable alert structure manually. -->
    <df-alert class="mb-5" dismissible>
      <div class="df-alert-collapse-main-text">Collapsed title</div>
      <div [ngbCollapse]="collapsed" class="df-alert-collapsed-text">Collapsed details</div>
    </df-alert>
  `,
  imports: [DfAlert]
})
export class CollapsibleAlertComponent {
  collapsed = true;
}
