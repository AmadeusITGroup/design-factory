import { Component } from '@angular/core';
import { DfTab, DfTabSet } from '@design-factory/angular/tabset';

@Component({
  imports: [DfTabSet, DfTab],
  styleUrl: './tabset.fixture.scss',
  template: `
    <df-tabset aria-label="Record" style="max-width: 20rem">
      <df-tab label="Summary" />
      <df-tab label="Details" />
      <df-tab label="Activity" />
      <df-tab label="Settings" />
      <df-tab label="History" />
    </df-tabset>
  `
})
export class TabsetWrapping {}
