import { Component } from '@angular/core';
import { DfCard } from '@design-factory/angular/card';
import { DfTab, DfTabContent, DfTabSet } from '@design-factory/angular/tabset';

@Component({
  selector: 'df-demo-tabset-within-card',
  imports: [DfCard, DfTabSet, DfTab, DfTabContent],
  template: `
    <df-card>
      <df-tabset aria-label="Record card" alignment="justified">
        <df-tab label="Summary">
          <ng-template dfTabContent>Record summary.</ng-template>
        </df-tab>
        <df-tab label="Details">
          <ng-template dfTabContent>Record details.</ng-template>
        </df-tab>
      </df-tabset>
    </df-card>
  `
})
export class DfDemoTabsetWithinCard {}
