import { Component } from '@angular/core';
import { DfAlert } from '@design-factory/angular/alert';
import { DfTab, DfTabContent, DfTabSet, DfTabSetOutlet } from '@design-factory/angular/tabset';

@Component({
  selector: 'df-demo-tabset-outlet',
  imports: [DfTabSet, DfTab, DfTabContent, DfTabSetOutlet, DfAlert],
  template: `
    <df-tabset aria-label="Record with an external panel" [panelOutlet]="panels">
      <df-tab label="Summary">
        <ng-template dfTabContent>Record summary.</ng-template>
      </df-tab>
      <df-tab label="Details">
        <ng-template dfTabContent>Record details.</ng-template>
      </df-tab>
    </df-tabset>

    <df-alert appearance="banner" type="info">The tab content is rendered below this banner.</df-alert>
    <df-tabset-outlet #panels />
  `
})
export class DfDemoTabsetOutlet {}
