import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {
  DfAppContainer,
  DfTopNav,
  DfTopNavBrand,
  DfTopNavNavigation,
  DfTopNavNavigationItem,
  DfTopNavNavigationLink
} from '@design-factory/angular/topnav';
import { DfToggle } from '@design-factory/angular/toggle';
export { childRoutes } from './routes';

@Component({
  selector: 'df-demo-topnav-navigation-tree',
  template: `
    <df-app-container>
      <df-topnav [mode]="showDropdown() ? 'dropdown' : 'sidenav'">
        <df-topnav-brand product="Design Factory" href="." />
        <df-topnav-navigation>
          <df-topnav-navigation-link routerLink="." label="Home" [routerLinkActiveOptions]="{ exact: true }" />
          <df-topnav-navigation-item routerLink="./features" label="Features">
            <df-topnav-navigation-link routerLink="./features/first" label="First Feature" />
            <df-topnav-navigation-link routerLink="./features/second" label="Second Feature" />
          </df-topnav-navigation-item>
          <df-topnav-navigation-link routerLink="./pricing" label="Pricing" />
          @if (showFlatSuperheader()) {
            <df-topnav-navigation-link routerLink="./policy" label="Policy" />
            <df-topnav-navigation-link routerLink="./help" label="Help" />
            <df-topnav-navigation-item routerLink="./blog" label="Blog">
              <df-topnav-navigation-link routerLink="./blog/2026-02-26" label="End of Chinese New Year" />
              <df-topnav-navigation-link routerLink="./blog/2026-01-01" label="Restrospective of 2025" />
            </df-topnav-navigation-item>
          }
        </df-topnav-navigation>
      </df-topnav>
      <main class="p-4 p-md-7">
        <div class="row">
          <div class="col">
            <h3>Options</h3>
            <div class="d-flex flex-column gap-2">
              <df-toggle size="sm" [(checked)]="showFlatSuperheader" aria-label="Layout with many links">
                Show layout with many links
              </df-toggle>
              <df-toggle size="sm" [(checked)]="showDropdown" aria-label="Dropdown mode"> Use dropdown mode </df-toggle>
            </div>
          </div>
          <div class="col">
            <h3>Page content</h3>
            <router-outlet />
          </div>
        </div>
      </main>
    </df-app-container>
  `,
  imports: [
    DfAppContainer,
    DfTopNav,
    DfTopNavBrand,
    DfTopNavNavigation,
    DfTopNavNavigationLink,
    DfTopNavNavigationItem,
    DfToggle,
    RouterOutlet
  ]
})
export class DfDemoTopNavNavigationTree {
  readonly showFlatSuperheader = signal(false);
  readonly showDropdown = signal(false);
}
