import { Component, viewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { trackWindow } from '@design-factory/angular/breakpoints';
import { UiShellSidenav } from './shell-sidenav';
import { UiShellTopnav } from './shell-topnav';
export { childRoutes } from './routes';

/**
 * Application shell with a TopNav, a SideNav and the main content.
 * Use it for applications with several sections that users switch between often.
 */
@Component({
  selector: 'df-demo-pattern-ui-shell-topnav-sidenav',
  template: `
    <div class="df-app-container d-flex flex-column vh-100">
      <df-demo-ui-shell-topnav
        [showAiAction]="false"
        [showToggle]="!isLgUp()"
        [navExpanded]="!(sidenav()?.isMinimized() ?? true)"
        (navExpandedChange)="sidenav()?.toggleMinimize(!$event)"
      />
      <div class="d-flex flex-grow-1 w-100" style="min-height: 0">
        <df-demo-ui-shell-sidenav />
        <main class="flex-grow-1 overflow-auto p-7">
          <router-outlet />
        </main>
      </div>
    </div>
  `,
  imports: [RouterOutlet, UiShellSidenav, UiShellTopnav]
})
export class DfDemoPatternUiShellTopnavSidenav {
  protected readonly sidenav = viewChild(UiShellSidenav);
  protected readonly isLgUp = trackWindow('lg', true);
}
