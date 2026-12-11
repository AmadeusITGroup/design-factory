import { Component } from '@angular/core';
import { DfAlert, DfAlertTitle, DfAlertDetails } from '@design-factory/angular/alert';

@Component({
  selector: 'df-demo-alert-ux-guidelines',
  template: `
    <df-alert type="tip">
      <df-alert-title>Part of the Amadeus team?</df-alert-title>
      <df-alert-details>
        Dive deeper with the
        <a
          href="https://amadeus.atlassian.net/wiki/spaces/UWM/pages/2547143793/Writing+for+user+interfaces"
          target="_blank"
          >Amadeus UX Writing Style Guide</a
        >.
      </df-alert-details>
    </df-alert>
  `,
  imports: [DfAlert, DfAlertTitle, DfAlertDetails]
})
export class DfdAlertUxGuidelines {}
