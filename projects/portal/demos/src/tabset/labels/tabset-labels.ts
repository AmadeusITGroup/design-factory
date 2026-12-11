import { Component } from '@angular/core';
import { DfIcon } from '@design-factory/angular/icon';
import { DfTab, DfTabContent, DfTabLabel, DfTabSet } from '@design-factory/angular/tabset';

@Component({
  selector: 'df-demo-tabset-labels',
  imports: [DfTabSet, DfTab, DfTabLabel, DfTabContent, DfIcon],
  template: `
    <df-tabset aria-label="Record labels">
      <df-tab #history aria-label="Record history">
        <ng-template dfTabLabel>
          <df-icon class="fa-circle-info" [class]="history.isSelected() ? 'fa-solid' : 'fa-light'" />
        </ng-template>
        <ng-template dfTabContent>An icon-only label with an accessible name.</ng-template>
      </df-tab>
      <df-tab>
        <ng-template dfTabLabel><df-icon class="fa-light fa-circle-info" /> Details</ng-template>
        <ng-template dfTabContent>An icon with text, supplied through a label template.</ng-template>
      </df-tab>
      <df-tab label="Summary">
        <ng-template dfTabContent>A plain-text label.</ng-template>
      </df-tab>
    </df-tabset>
  `
})
export class DfDemoTabsetLabels {}
