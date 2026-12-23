import { Component, inject, signal, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, NavigationEnd, Router, RouterOutlet, type Route } from '@angular/router';
import { trackWindow } from '@design-factory/angular/breakpoints';
import { filter } from 'rxjs';
import { getLeafRoute, type UiShellRouteData } from './route-data';
import { UiShellAiPanel } from './shell-ai-panel';
import { UiShellSidenav } from './shell-sidenav';
import { UiShellTopnav } from './shell-topnav';
export { childRoutes } from './routes';

/**
 * Application shell: TopNav, SideNav, main content and an AI Assistant side panel.
 * The data of the current route decides whether the SideNav is displayed and whether the panel opens.
 */
@Component({
  selector: 'df-demo-pattern-ui-shell-flow',
  template: `
    <div class="df-app-container d-flex flex-column vh-100">
      <df-demo-ui-shell-topnav
        [showToggle]="!isLgUp() && !routeData().hideSidenav"
        [navExpanded]="!(sidenav()?.isMinimized() ?? true)"
        (navExpandedChange)="sidenav()?.toggleMinimize(!$event)"
        (aiPanelToggle)="toggleAiPanel()"
      />
      <div class="d-flex flex-grow-1 w-100" style="min-height: 0">
        @if (!routeData().hideSidenav) {
          <df-demo-ui-shell-sidenav />
        }
        <main class="flex-grow-1 overflow-auto p-7">
          <router-outlet />
        </main>
        <df-demo-ui-shell-ai-panel [(visible)]="aiPanelVisible" />
      </div>
    </div>
  `,
  imports: [RouterOutlet, UiShellAiPanel, UiShellSidenav, UiShellTopnav]
})
export class DfDemoPatternUiShellFlow {
  private readonly route = inject(ActivatedRoute);
  private currentPage: Route | null = null;
  protected readonly sidenav = viewChild(UiShellSidenav);

  protected readonly routeData = signal<Partial<UiShellRouteData>>({});
  protected readonly aiPanelVisible = signal(false);
  protected readonly isLgUp = trackWindow('lg', true);

  constructor() {
    inject(Router)
      .events.pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed()
      )
      .subscribe(() => this.updateLayout());
  }

  private updateLayout() {
    const leaf = getLeafRoute(this.route);
    const data = leaf.snapshot.data as Partial<UiShellRouteData>;
    this.routeData.set(data);
    // Query parameter or fragment changes keep the page: don't override the user's choice for the panel
    if (leaf.routeConfig !== this.currentPage) {
      this.currentPage = leaf.routeConfig;
      // Only open the panel automatically when it doesn't cover the page content
      this.aiPanelVisible.set(!!data.showAiPanel && this.isLgUp());
    }
  }

  protected toggleAiPanel() {
    this.aiPanelVisible.update((visible) => !visible);
  }
}
