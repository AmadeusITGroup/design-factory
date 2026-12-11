import { Component } from '@angular/core';
import { DfCard } from '@design-factory/angular/card';
import { DfIcon, ɵcircleInfo } from '@design-factory/angular/icon';
import { DfTab, DfTabContent, DfTabLabel, DfTabSet } from '@design-factory/angular/tabset';

@Component({
  imports: [DfCard, DfTabSet, DfTab, DfTabLabel, DfTabContent, DfIcon],
  styleUrl: './tabset.fixture.scss',
  template: `
    <!-- The closable card fits its content so the last tab is content-sized next to the rounded corner. -->
    @for (example of examples; track example.id) {
      <df-card class="example" [id]="example.id" [style.width]="example.closable ? 'fit-content' : null">
        <df-tabset [alignment]="example.alignment" aria-label="Record">
          <df-tab [closable]="example.closable">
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
      </df-card>
    }
  `
})
export class TabsetCard {
  readonly infoIcon = ɵcircleInfo;
  readonly examples = [
    { id: 'start', alignment: 'start', closable: false },
    { id: 'justified', alignment: 'justified', closable: false },
    { id: 'closable', alignment: 'justified', closable: true }
  ] as const;
}
