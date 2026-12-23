import { Component, signal, viewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { trackWindow } from '@design-factory/angular/breakpoints';
import { UiShellAiPanel } from './shell-ai-panel';
import { UiShellSidenav } from './shell-sidenav';
import { UiShellTopnav } from './shell-topnav';
export { childRoutes } from './routes';

/**
 * Application shell with a TopNav, a SideNav, the main content and an AI Assistant side panel.
 * Use it when users need contextual help or actions next to the content while they work.
 */
@Component({
  selector: 'df-demo-pattern-ui-shell-topnav-sidenav-panel',
  template: `
    <div class="df-app-container d-flex flex-column vh-100">
      <df-demo-ui-shell-topnav
        [showToggle]="!isLgUp()"
        [navExpanded]="!(sidenav()?.isMinimized() ?? true)"
        (navExpandedChange)="sidenav()?.toggleMinimize(!$event)"
        (aiPanelToggle)="aiPanelVisible.set(!aiPanelVisible())"
      />
      <div class="d-flex flex-grow-1 w-100" style="min-height: 0">
        <df-demo-ui-shell-sidenav />
        <main class="flex-grow-1 overflow-auto p-7">
          <router-outlet />
        </main>
        <df-demo-ui-shell-ai-panel [(visible)]="aiPanelVisible" />
      </div>
    </div>
  `,
  imports: [RouterOutlet, UiShellAiPanel, UiShellSidenav, UiShellTopnav]
})
export class DfDemoPatternUiShellTopnavSidenavPanel {
  protected readonly sidenav = viewChild(UiShellSidenav);
  protected readonly isLgUp = trackWindow('lg', true);
  // Only open the panel by default when it doesn't cover the page content
  protected readonly aiPanelVisible = signal(this.isLgUp());
}
