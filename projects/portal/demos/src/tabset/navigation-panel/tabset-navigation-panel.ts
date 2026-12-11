import { Component, computed, inject } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { DfAlert } from '@design-factory/angular/alert';
import { DfTabLink, DfTabSetNav, DfTabSetNavPanel } from '@design-factory/angular/tabset';
export { childRoutes } from './routes';

@Component({
  selector: 'df-demo-tabset-navigation-panel',
  host: { class: 'd-block p-5' },
  imports: [DfTabSetNav, DfTabLink, DfTabSetNavPanel, RouterLink, RouterOutlet, DfAlert],
  template: `
    <p class="mb-5 text-break">
      <strong>Current URL:</strong> <code class="ms-2">{{ url() }}</code>
    </p>
    <df-tabset-nav aria-label="Record with an external panel" alignment="justified" [panel]="contentPanel">
      <a dfTabLink routerLink="summary">Summary</a>
      <a dfTabLink routerLink="details">Details</a>
    </df-tabset-nav>
    <df-alert appearance="banner" type="info">The tab content is rendered below this banner.</df-alert>
    <df-tabset-nav-panel #contentPanel>
      <router-outlet />
    </df-tabset-nav-panel>
  `
})
export class DfDemoTabsetNavigationPanel {
  private readonly router = inject(Router);
  readonly url = computed(() => this.router.lastSuccessfulNavigation()?.finalUrl?.toString());
}
