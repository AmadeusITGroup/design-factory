import { Component } from '@angular/core';
import { DfTab, DfTabContent, DfTabSet } from '@design-factory/angular/tabset';
import { TabsetNote } from './tabset-note';

@Component({
  selector: 'df-demo-tabset-keep-content',
  imports: [DfTabSet, DfTab, DfTabContent, TabsetNote],
  template: `
    <p>Edit each note, switch to Preview, then return to Notes.</p>
    <div class="row g-6">
      <div class="col-12 col-md-6">
        <h3>Default: reset on leaving</h3>
        <df-tabset aria-label="Resetting content">
          <df-tab label="Notes">
            <ng-template dfTabContent><df-demo-tabset-note label="Resetting note" /></ng-template>
          </df-tab>
          <df-tab label="Preview">
            <ng-template dfTabContent>Return to Notes to see a fresh draft.</ng-template>
          </df-tab>
        </df-tabset>
      </div>
      <div class="col-12 col-md-6">
        <h3>Keep visited content</h3>
        <df-tabset aria-label="Retained content" keepContent>
          <df-tab label="Notes">
            <ng-template dfTabContent><df-demo-tabset-note label="Retained note" /></ng-template>
          </df-tab>
          <df-tab label="Preview">
            <ng-template dfTabContent>Return to Notes to continue editing the same draft.</ng-template>
          </df-tab>
        </df-tabset>
      </div>
    </div>
  `
})
export class DfDemoTabsetKeepContent {}
