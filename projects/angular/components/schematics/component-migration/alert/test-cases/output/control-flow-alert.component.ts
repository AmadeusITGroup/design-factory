import { DfAlert } from '@design-factory/angular/alert';
import { Component } from '@angular/core';

@Component({
  selector: 'app-control-flow-alert',
  template: `
    @switch (status) {
      @case ('admin') {
        <!-- TODO(df-migration alert.review): This alert was migrated automatically. Verify behavior and visual appearance. -->
        <df-alert dismissible type="info" class="mb-5">Contact your admin.</df-alert>
      }
    }
  `,
  imports: [DfAlert]
})
export class ControlFlowAlertComponent {
  status = 'admin';
}
