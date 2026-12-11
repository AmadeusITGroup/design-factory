import { Component } from '@angular/core';
import { DfIcon } from '@design-factory/angular/icon';
import { DfTab, DfTabContent, DfTabLabel, DfTabSet } from '@design-factory/angular/tabset';

@Component({
  selector: 'df-demo-tabset-basic',
  imports: [DfTabSet, DfTab, DfTabLabel, DfTabContent, DfIcon],
  template: `
    <df-tabset aria-label="Record">
      <df-tab>
        <ng-template dfTabLabel><df-icon class="fa-light fa-circle-info" /> Summary</ng-template>
        <ng-template dfTabContent>Record summary.</ng-template>
      </df-tab>
      <df-tab label="Details">
        <ng-template dfTabContent>Record details.</ng-template>
      </df-tab>
      <df-tab label="History" disabled>
        <ng-template dfTabContent>Record history.</ng-template>
      </df-tab>
    </df-tabset>
  `
})
export class DfDemoTabsetBasic {}
