import { Component } from '@angular/core';
import { DfAlert } from '@design-factory/angular/alert';
import {
  DfAppContainer,
  DfTopNav,
  DfTopNavBrand,
  DfTopNavNavigation,
  DfTopNavNavigationLink
} from '@design-factory/angular/topnav';

@Component({
  selector: 'app-alert-page',
  imports: [DfAlert, DfAppContainer, DfTopNav, DfTopNavBrand, DfTopNavNavigation, DfTopNavNavigationLink],
  styles: `
    df-alert {
      margin-bottom: var(--df-spacing-5);
    }
  `,
  template: `
    <df-app-container>
      <df-topnav>
        <df-topnav-brand product="Design Factory" />
        <df-topnav-navigation>
          <df-topnav-navigation-link label="Home" href="javascript:void(0);" />
        </df-topnav-navigation>
      </df-topnav>
      <main>
        <df-alert appearance="banner" type="success" dismissible
          >Well done! You successfully read this important alert message.</df-alert
        >
      </main>
    </df-app-container>
  `
})
export class AlertPage {}
