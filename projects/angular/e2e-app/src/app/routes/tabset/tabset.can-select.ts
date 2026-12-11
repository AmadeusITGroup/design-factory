import { Component, signal } from '@angular/core';
import { DfTab, DfTabContent, DfTabSet, type DfTabSetCanSelect } from '@design-factory/angular/tabset';

@Component({
  imports: [DfTabSet, DfTab, DfTabContent],
  styleUrl: './tabset.fixture.scss',
  template: `
    <df-tabset aria-label="Record" [canSelect]="canSelect">
      <df-tab id="summary" label="Summary">
        <ng-template dfTabContent>Record summary.</ng-template>
      </df-tab>
      <df-tab id="details" label="Details">
        <ng-template dfTabContent>Record details.</ng-template>
      </df-tab>
    </df-tabset>
    @if (request(); as request) {
      <p>Switch from {{ request.current }} to {{ request.next }}?</p>
      <button type="button" (click)="answer(true)">Allow</button>
      <button type="button" (click)="answer(false)">Stay</button>
    }
  `
})
export class TabsetCanSelect {
  readonly request = signal<
    { current: string | undefined; next: string; resolve: (allowed: boolean) => void } | undefined
  >(undefined);

  readonly canSelect: DfTabSetCanSelect = ({ current, next }) =>
    new Promise<boolean>((resolve) => this.request.set({ current, next, resolve }));

  answer(allowed: boolean): void {
    this.request()?.resolve(allowed);
    this.request.set(undefined);
  }
}
