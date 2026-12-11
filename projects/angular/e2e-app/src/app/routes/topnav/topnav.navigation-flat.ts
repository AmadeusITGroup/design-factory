import { Component, input } from '@angular/core';
import {
  DfAppContainer,
  DfTopNav,
  DfTopNavBrand,
  DfTopNavNavigation,
  DfTopNavNavigationLink
} from '@design-factory/angular/topnav';

@Component({
  template: `
    <df-app-container>
      <df-topnav>
        <df-topnav-brand product="Design Factory" />
        <df-topnav-navigation>
          <df-topnav-navigation-link routerLink="/home" label="Home" />
          <df-topnav-navigation-link routerLink="/topnav/navigation-flat" label="Features" />
          <df-topnav-navigation-link href="https://amadeus.com/en" label="Amadeus.com" />
          @if (manyLinks()) {
            <df-topnav-navigation-link routerLink="/policy" label="Policy" />
            <df-topnav-navigation-link routerLink="/help" label="Help" />
            <df-topnav-navigation-link routerLink="/blog" label="Blog" />
          }
        </df-topnav-navigation>
      </df-topnav>
      <main class="main-content">Content</main>
    </df-app-container>
  `,
  imports: [DfAppContainer, DfTopNav, DfTopNavBrand, DfTopNavNavigation, DfTopNavNavigationLink],
  styles: `
    .main-content {
      padding: var(--df-spacing-4);
      @media (min-width: 768px) {
        padding: var(--df-spacing-7);
      }
    }
  `
})
export class TopNavNavigationFlat {
  readonly manyLinks = input(false);
}
