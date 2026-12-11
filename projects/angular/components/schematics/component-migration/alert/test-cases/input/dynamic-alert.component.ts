import { Component } from '@angular/core';
import { NgbAlert } from '@ng-bootstrap/ng-bootstrap/alert';

@Component({
  selector: 'app-dynamic-alert',
  template: `
    <ngb-alert [class]="alertClasses">Dynamic class alert</ngb-alert>
    <ngb-alert [ngClass]="alertClassMap">Dynamic ngClass alert</ngb-alert>
    <ngb-alert [class.df-alert-sm]="small">Dynamic legacy class alert</ngb-alert>
    <ngb-alert [class.df-page-alert]="pageLevel">Dynamic page alert</ngb-alert>
  `,
  imports: [NgbAlert]
})
export class DynamicAlertComponent {
  alertClasses = 'df-alert-sm';
  alertClassMap = { 'df-alert-lg': true };
  small = true;
  pageLevel = true;
}
