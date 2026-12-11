import { Component, signal } from '@angular/core';
import { DfTab, DfTabContent, DfTabSet } from '@design-factory/angular/tabset';

@Component({
  imports: [DfTabSet, DfTab, DfTabContent],
  styleUrl: './tabset.fixture.scss',
  template: `
    <button type="button" data-testid="before">Before</button>
    <df-tabset aria-label="Record">
      <df-tab label="Summary" closable (closeRequested)="requestClose('summary')">
        <ng-template dfTabContent>Record summary.</ng-template>
      </df-tab>
      <df-tab label="History" closable disabled (closeRequested)="requestClose('history')">
        <ng-template dfTabContent>Record history.</ng-template>
      </df-tab>
      <df-tab label="Details" closable (closeRequested)="requestClose('details')">
        <ng-template dfTabContent
          ><label>Note <input value="Draft" /></label
        ></ng-template>
      </df-tab>
      <df-tab label="More">
        <ng-template dfTabContent>More information.</ng-template>
      </df-tab>
    </df-tabset>
    <button type="button" data-testid="after">After</button>
    <output data-testid="close-requests">{{ requests().join(',') }}</output>
  `
})
export class TabsetInteractions {
  readonly requests = signal<string[]>([]);

  requestClose(id: string): void {
    this.requests.update((requests) => [...requests, id]);
  }
}
