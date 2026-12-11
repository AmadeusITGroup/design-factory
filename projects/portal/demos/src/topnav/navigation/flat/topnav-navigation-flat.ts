import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {
  DfAppContainer,
  DfTopNav,
  DfTopNavBrand,
  DfTopNavNavigation,
  DfTopNavNavigationLink
} from '@design-factory/angular/topnav';
import { DfToggle } from '@design-factory/angular/toggle';
export { childRoutes } from './routes';

@Component({
  selector: 'df-demo-topnav-navigation-flat',
  template: `
    <df-app-container>
      <df-topnav>
        <df-topnav-brand product="Design Factory" href="." />
        <df-topnav-navigation>
          <df-topnav-navigation-link routerLink="." label="Home" [routerLinkActiveOptions]="{ exact: true }" />
          <df-topnav-navigation-link routerLink="./features" label="Features" />
          <df-topnav-navigation-link href="https://amadeus.com/en" label="Amadeus.com" />
          @if (showFlatSuperheader()) {
            <df-topnav-navigation-link routerLink="./policy" label="Policy" />
            <df-topnav-navigation-link routerLink="./help" label="Help" />
            <df-topnav-navigation-link routerLink="./blog" label="Blog" />
          }
        </df-topnav-navigation>
      </df-topnav>
      <main class="p-4 p-md-7">
        <div class="row">
          <div class="col">
            <h3>Options</h3>
            <df-toggle size="sm" [(checked)]="showFlatSuperheader" aria-label="Layout with many links">
              Show layout with many links
            </df-toggle>
          </div>
          <div class="col">
            <h3>Page content</h3>
            <router-outlet />
          </div>
        </div>
      </main>
    </df-app-container>
  `,
  imports: [DfAppContainer, DfTopNav, DfTopNavBrand, DfTopNavNavigation, DfTopNavNavigationLink, DfToggle, RouterOutlet]
})
export class DfDemoTopNavNavigationFlat {
  readonly showFlatSuperheader = signal(false);
}
