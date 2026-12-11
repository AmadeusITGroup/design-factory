import { Component, signal } from '@angular/core';
import { DfTab, DfTabContent, DfTabSet } from '@design-factory/angular/tabset';
import { DfToggle } from '@design-factory/angular/toggle';

@Component({
  selector: 'df-demo-tabset-alignment',
  imports: [DfTabSet, DfTab, DfTabContent, DfToggle],
  template: `
    <df-tabset aria-label="Record alignment" [alignment]="justified() ? 'justified' : 'start'">
      <df-tab label="Summary">
        <ng-template dfTabContent>Record summary.</ng-template>
      </df-tab>
      <df-tab label="Travel details">
        <ng-template dfTabContent>Record details.</ng-template>
      </df-tab>
      <df-tab label="Payment history">
        <ng-template dfTabContent>Record history.</ng-template>
      </df-tab>
    </df-tabset>
    <df-toggle class="mt-5" [(checked)]="justified" aria-label="Alignment">
      {{ justified() ? 'Justified' : 'Start' }}
    </df-toggle>
  `
})
export class DfDemoTabsetAlignment {
  readonly justified = signal(false);
}
