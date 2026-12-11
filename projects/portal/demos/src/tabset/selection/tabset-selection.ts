import { Component, signal } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfTab, DfTabContent, DfTabSet } from '@design-factory/angular/tabset';
import { DfToggle } from '@design-factory/angular/toggle';

@Component({
  selector: 'df-demo-tabset-selection',
  imports: [DfTabSet, DfTab, DfTabContent, DfButton, DfToggle],
  template: `
    <df-tabset aria-label="Record selection" [(selected)]="selected">
      <df-tab id="summary" label="Summary">
        <ng-template dfTabContent>Record summary.</ng-template>
      </df-tab>
      <df-tab id="details" label="Details">
        <ng-template dfTabContent>Record details.</ng-template>
      </df-tab>
      <df-tab id="history" label="History" [disabled]="historyDisabled()">
        <ng-template dfTabContent>Record history.</ng-template>
      </df-tab>
    </df-tabset>
    <p class="mt-5">
      Selected: <code>{{ selected() ?? 'undefined' }}</code>
    </p>
    <div class="d-flex flex-wrap align-items-center gap-5">
      <button dfButton appearance="outline" (click)="selected.set('details')">Select Details</button>
      <df-toggle [(checked)]="historyDisabled" aria-label="Disable History">Disable History</df-toggle>
    </div>
  `
})
export class DfDemoTabsetSelection {
  readonly selected = signal<string | undefined>('summary');
  readonly historyDisabled = signal(true);
}
