import { booleanAttribute, Component, input } from '@angular/core';
import {
  DfAppContainer,
  DfTopNav,
  DfTopNavBrand,
  DfTopNavNavigation,
  DfTopNavNavigationItem,
  DfTopNavNavigationLink
} from '@design-factory/angular/topnav';

@Component({
  selector: 'df-demo-topnav-navigation-tree',
  template: `
    <df-app-container [disableInitialDesktopAutoScroll]="disableInitialDesktopAutoScroll()">
      <df-topnav [mode]="dropdown() ? 'dropdown' : 'sidenav'">
        <df-topnav-brand product="Design Factory" />
        <df-topnav-navigation>
          <df-topnav-navigation-link routerLink="/home" label="Home" icon="fa-house" />
          <df-topnav-navigation-item routerLink="/topnav" label="Features" icon="fa-sparkles">
            <df-topnav-navigation-link routerLink="/topnav/navigation-tree" label="First Feature" />
            <df-topnav-navigation-link href="https://amadeus.com/en" label="Amadeus.com" />
          </df-topnav-navigation-item>
          <df-topnav-navigation-link routerLink="/pricing" label="Pricing" />
          @if (manyLinks()) {
            <df-topnav-navigation-link routerLink="/policy" label="Policy" />
            <df-topnav-navigation-link href="https://www.google.com/" label="Google.com" />
            <df-topnav-navigation-item routerLink="/blog" label="Blog">
              <df-topnav-navigation-link routerLink="/blog/2026-02-26" label="End of Chinese New Year" />
              <df-topnav-navigation-link href="/blog/2026-01-01" label="Restrospective of 2025" />
            </df-topnav-navigation-item>
          }
        </df-topnav-navigation>
      </df-topnav>
      <main class="main-content">Content</main>
    </df-app-container>
  `,
  imports: [
    DfAppContainer,
    DfTopNav,
    DfTopNavBrand,
    DfTopNavNavigation,
    DfTopNavNavigationLink,
    DfTopNavNavigationItem
  ],
  styles: `
    .main-content {
      padding: var(--df-spacing-4);
      @media (min-width: 768px) {
        padding: var(--df-spacing-7);
      }
    }
  `
})
export class DfDemoTopNavNavigationTree {
  readonly manyLinks = input(false);
  readonly dropdown = input(false);
  readonly disableInitialDesktopAutoScroll = input(false, { transform: booleanAttribute });
}
