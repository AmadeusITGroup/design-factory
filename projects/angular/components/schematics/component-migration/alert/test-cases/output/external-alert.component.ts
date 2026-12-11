import { DfAlert } from '@design-factory/angular/alert';
import { Component } from '@angular/core';
import { DfInsertIconDirective } from '@design-factory/design-factory';

@Component({
  selector: 'app-external-alert',
  template: `
    <!-- TODO(df-migration alert.review): This alert was migrated automatically. Verify behavior and visual appearance. -->
    <df-alert dismissible class="mb-5">External alert</df-alert>
    <ngb-toast dfInsertToastIcon>Toast still needs the icon directive</ngb-toast>
  `,
  imports: [DfInsertIconDirective, DfAlert]
})
export class ExternalAlertComponent {}
