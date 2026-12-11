import { Component } from '@angular/core';
import { DfAlert } from '@design-factory/angular/alert';
import { DfCard, DfCardBody, DfCardHeader } from '@design-factory/angular/card';

@Component({
  selector: 'df-demo-alert-card',
  templateUrl: './alert-card.html',
  imports: [DfAlert, DfCard, DfCardBody, DfCardHeader]
})
export class DfDemoAlertCard {}
