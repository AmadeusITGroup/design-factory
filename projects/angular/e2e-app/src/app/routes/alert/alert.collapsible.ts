import { Component, input } from '@angular/core';
import { DfAlert, DfAlertDetails, type DfAlertSize, DfAlertTitle } from '@design-factory/angular/alert';

@Component({
  selector: 'app-alert-collapsible',
  imports: [DfAlert, DfAlertTitle, DfAlertDetails],
  styles: `
    df-alert {
      margin-bottom: var(--df-spacing-5);
    }
  `,
  template: `
    <df-alert expandable dismissible [size]="size()">
      <df-alert-title><strong>Warning!</strong> check yourself, you're not looking too good.</df-alert-title>
      <df-alert-details>
        Amadeus Selling Platform Connect is the next-generation booking and fullfilment for travel agencies that's
        designed to free you from technology constraints so you can put your passion to work.
      </df-alert-details>
    </df-alert>
  `
})
export class AlertCollapsible {
  readonly size = input<DfAlertSize>('md');
}
