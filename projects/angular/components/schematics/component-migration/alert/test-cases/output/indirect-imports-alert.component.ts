import { Component } from '@angular/core';
import { ALERT_IMPORTS } from './indirect-imports-alert.shared';

@Component({
  selector: 'app-indirect-imports-alert',
  template: `<!-- TODO(df-migration alert.review): This alert was migrated automatically. Verify behavior and visual appearance. -->
    <df-alert class="mb-5" dismissible>Indirect imports alert</df-alert>`,
  // TODO(df-migration alert.indirect-component-imports): Component imports use an indirect value. Add DfAlert to that imports value after verifying its shape.
  imports: ALERT_IMPORTS
})
export class IndirectImportsAlertComponent {}
