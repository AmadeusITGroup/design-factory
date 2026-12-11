import { Component } from '@angular/core';
import { ALERT_IMPORTS } from './indirect-imports-alert.shared';

@Component({
  selector: 'app-indirect-imports-alert',
  template: `<ngb-alert>Indirect imports alert</ngb-alert>`,
  imports: ALERT_IMPORTS
})
export class IndirectImportsAlertComponent {}
