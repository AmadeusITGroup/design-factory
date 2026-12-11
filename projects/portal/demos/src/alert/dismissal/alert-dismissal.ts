import { Component, signal } from '@angular/core';
import { DfAlert, type DfAlertType } from '@design-factory/angular/alert';
import { DfButton } from '@design-factory/angular/button';

const ALERTS: { type: DfAlertType; message: string }[] = [
  { type: 'success', message: 'Profile saved successfully.' },
  { type: 'info', message: 'A new fare is available for this itinerary.' },
  { type: 'warning', message: 'Some traveler details still need review.' },
  { type: 'danger', message: 'Ticketing failed. Please try again.' }
];

@Component({
  selector: 'df-demo-alert-dismissal',
  templateUrl: './alert-dismissal.html',
  imports: [DfAlert, DfButton]
})
export class DfDemoAlertDismissal {
  readonly alerts = signal([...ALERTS]);

  close(type: DfAlertType) {
    this.alerts.update((alerts) => alerts.filter((alert) => alert.type !== type));
  }

  reset() {
    this.alerts.set([...ALERTS]);
  }
}
