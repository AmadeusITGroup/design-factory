import { Component } from '@angular/core';
import { DfIcon, ɵcircleInfo } from '@design-factory/angular/icon';
import { DfTab, DfTabContent, DfTabLabel, DfTabSet, DfTabSetOutlet } from '@design-factory/angular/tabset';
import { DfEnvBanner } from '@design-factory/angular/topnav';

@Component({
  imports: [DfTabSet, DfTab, DfTabLabel, DfTabContent, DfTabSetOutlet, DfEnvBanner, DfIcon],
  styleUrl: './tabset.fixture.scss',
  template: `
    <df-tabset aria-label="Record" [panelOutlet]="panels">
      <df-tab>
        <ng-template dfTabLabel><df-icon [icon]="infoIcon" /> Summary</ng-template>
        <ng-template dfTabContent>Record summary.</ng-template>
      </df-tab>
      <df-tab disabled>
        <ng-template dfTabLabel><df-icon [icon]="infoIcon" /> History</ng-template>
        <ng-template dfTabContent>Record history.</ng-template>
      </df-tab>
      <df-tab label="Details">
        <ng-template dfTabContent>Record details.</ng-template>
      </df-tab>
    </df-tabset>
    <df-env-banner>Staging Environment</df-env-banner>
    <df-tabset-outlet #panels />
  `
})
export class TabsetOutlet {
  readonly infoIcon = ɵcircleInfo;
}
