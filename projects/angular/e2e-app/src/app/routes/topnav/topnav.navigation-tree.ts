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
      @if (fragmentDemo()) {
        <main class="fragment-demo">
          <a href="/topnav/navigation-tree?fragmentDemo=true#fragment-heading">Jump to heading</a>
          <div class="fragment-panel">
            <h2 id="fragment-heading">Fragment heading</h2>
          </div>
          <div aria-hidden="true" class="fragment-overflow"></div>
        </main>
      } @else {
        <main class="main-content">Content</main>
      }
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

    .fragment-demo {
      display: flex;
      flex-direction: column;
    }

    .fragment-demo > a {
      min-block-size: 40px;
    }

    .fragment-panel {
      flex: 1 1 0;
      overflow: auto;
    }

    .fragment-panel h2 {
      margin-block: 100dvh;
    }

    /* Give the shell a scroll range if it uses overflow: hidden. */
    .fragment-overflow {
      position: absolute;
      inset: 0 auto auto 0;
      block-size: 100dvh;
      inline-size: 1px;
    }
  `
})
export class DfDemoTopNavNavigationTree {
  readonly manyLinks = input(false);
  readonly dropdown = input(false);
  readonly fragmentDemo = input(false, { transform: booleanAttribute });
  readonly disableInitialDesktopAutoScroll = input(false, { transform: booleanAttribute });
}
