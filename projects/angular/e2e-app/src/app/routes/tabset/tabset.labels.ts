import { Component } from '@angular/core';
import { DfIcon, ɵcircleInfo, ɵcircleInfoSolid } from '@design-factory/angular/icon';
import { DfTab, DfTabContent, DfTabLabel, DfTabSet } from '@design-factory/angular/tabset';

@Component({
  imports: [DfTabSet, DfTab, DfTabLabel, DfTabContent, DfIcon],
  styleUrl: './tabset.fixture.scss',
  template: `
    <df-tabset aria-label="Record">
      <df-tab label="Summary" aria-label="Summary for this record">
        <ng-template dfTabContent>Record summary.</ng-template>
      </df-tab>
      <df-tab #details aria-label="Details for this record">
        <ng-template dfTabLabel><df-icon [icon]="details.isSelected() ? infoIconSolid : infoIcon" /></ng-template>
        <ng-template dfTabContent>Record details.</ng-template>
      </df-tab>
      <df-tab>
        <ng-template dfTabLabel><df-icon [icon]="infoIcon" /> History</ng-template>
        <ng-template dfTabContent>Record history.</ng-template>
      </df-tab>
    </df-tabset>
  `
})
export class TabsetLabels {
  readonly infoIcon = ɵcircleInfo;
  readonly infoIconSolid = ɵcircleInfoSolid;
}
