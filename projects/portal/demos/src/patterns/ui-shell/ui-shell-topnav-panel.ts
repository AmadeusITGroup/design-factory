import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { trackWindow } from '@design-factory/angular/breakpoints';
import { UiShellAiPanel } from './shell-ai-panel';
import { UiShellTopnav } from './shell-topnav';
export { childRoutes } from './routes';

/**
 * Application shell with a TopNav, the main content and an AI Assistant side panel, without a SideNav.
 * Use it for detail pages that need the full width, where a breadcrumb leads back to the parent pages.
 */
@Component({
  selector: 'df-demo-pattern-ui-shell-topnav-panel',
  template: `
    <div class="df-app-container d-flex flex-column vh-100">
      <df-demo-ui-shell-topnav (aiPanelToggle)="aiPanelVisible.set(!aiPanelVisible())" />
      <div class="d-flex flex-grow-1 w-100" style="min-height: 0">
        <main class="flex-grow-1 overflow-auto p-7">
          <router-outlet />
        </main>
        <df-demo-ui-shell-ai-panel [(visible)]="aiPanelVisible" />
      </div>
    </div>
  `,
  imports: [RouterOutlet, UiShellAiPanel, UiShellTopnav]
})
export class DfDemoPatternUiShellTopnavPanel {
  protected readonly isLgUp = trackWindow('lg', true);
  // Only open the panel by default when it doesn't cover the page content
  protected readonly aiPanelVisible = signal(this.isLgUp());
}
