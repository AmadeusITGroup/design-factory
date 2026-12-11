import { Component } from '@angular/core';
import { DfAlert, DfAlertDetails, DfAlertTitle } from '@design-factory/angular/alert';

@Component({
  selector: 'df-demo-alert-basic',
  templateUrl: './alert-basic.html',
  imports: [DfAlert, DfAlertTitle, DfAlertDetails]
})
export class DfDemoAlertBasic {}
