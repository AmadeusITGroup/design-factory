import { Component } from '@angular/core';
import { DfIcon, ɵcircleInfo } from '@design-factory/angular/icon';
import { DfTab, DfTabContent, DfTabLabel, DfTabSet } from '@design-factory/angular/tabset';

@Component({
  imports: [DfTabSet, DfTab, DfTabLabel, DfTabContent, DfIcon],
  styleUrl: './tabset.fixture.scss',
  template: `
    @for (example of examples; track example.id) {
      <div class="example" [id]="example.id">
        <df-tabset [alignment]="example.alignment" aria-label="Record">
          <df-tab [id]="example.id + '-summary'" [closable]="example.closable">
            <ng-template dfTabLabel><df-icon [icon]="infoIcon" /> Summary</ng-template>
            <ng-template dfTabContent>Record summary.</ng-template>
          </df-tab>
          <df-tab [closable]="example.closable" disabled>
            <ng-template dfTabLabel><df-icon [icon]="infoIcon" /> History</ng-template>
            <ng-template dfTabContent>Record history.</ng-template>
          </df-tab>
          <df-tab label="Details" [closable]="example.closable">
            <ng-template dfTabContent>Record details.</ng-template>
          </df-tab>
        </df-tabset>
      </div>
    }
  `
})
export class TabsetBasic {
  readonly infoIcon = ɵcircleInfo;
  readonly examples = [
    { id: 'start', alignment: 'start', closable: false },
    { id: 'justified', alignment: 'justified', closable: false },
    { id: 'closable', alignment: 'start', closable: true }
  ] as const;
}
