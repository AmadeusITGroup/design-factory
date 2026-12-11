import { Component } from '@angular/core';
import { DfAppContainer, DfEnvBanner, DfTopNav, DfTopNavBrand } from '@design-factory/angular/topnav';

@Component({
  selector: 'df-demo-topnav-environment-banner',
  template: `
    <df-app-container>
      <df-topnav>
        <df-topnav-brand product="Design Factory" href="." />
      </df-topnav>
      <df-env-banner>Test Environment</df-env-banner>
      <main class="p-4 p-md-7">
        <h3>Content</h3>
        <p>Page content goes here</p>
      </main>
    </df-app-container>
  `,
  imports: [DfAppContainer, DfTopNav, DfTopNavBrand, DfEnvBanner]
})
export class DfDemoTopNavEnvironmentBanner {}
