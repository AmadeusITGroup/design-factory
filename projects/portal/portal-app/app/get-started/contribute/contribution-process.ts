import { Component } from '@angular/core';
import { DfTab, DfTabContent, DfTabSet } from '@design-factory/angular/tabset';
import { DfContributionStepComponent } from './contribution-step-process';

@Component({
  selector: 'df-demo-get-started-contribution-process',
  templateUrl: './contribution-process.html',
  imports: [DfContributionStepComponent, DfTabSet, DfTab, DfTabContent],
  styles: `
    .stepper {
      display: flex;
      justify-content: space-between;
      gap: var(--df-spacing-4);
      margin-bottom: var(--df-spacing-6);
      margin-top: var(--df-spacing-6);
    }
  `
})
export class DfdGetStartedContributionProcess {}
