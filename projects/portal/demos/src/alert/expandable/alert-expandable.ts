import { Component, signal } from '@angular/core';
import { DfAlert, DfAlertDetails, DfAlertTitle } from '@design-factory/angular/alert';

@Component({
  selector: 'df-demo-alert-expandable',
  templateUrl: './alert-expandable.html',
  imports: [DfAlert, DfAlertTitle, DfAlertDetails]
})
export class DfDemoAlertExpandable {
  readonly expanded = signal(false);
}
