import { Component, computed, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { DfTabLink, DfTabSetNav } from '@design-factory/angular/tabset';
export { childRoutes } from './routes';

@Component({
  selector: 'df-demo-tabset-navigation-matching',
  host: { class: 'd-block p-5' },
  imports: [DfTabSetNav, DfTabLink, RouterLink],
  template: `
    <p class="mb-5 text-break">
      <strong>Current URL:</strong> <code class="ms-2">{{ url() }}</code>
    </p>
    <df-tabset-nav aria-label="Record route matching">
      <a dfTabLink routerLink="./" [routerLinkActiveOptions]="{ exact: true }">Summary</a>
      <a dfTabLink routerLink="details" [queryParams]="{ view: 'full' }" fragment="note">Details</a>
    </df-tabset-nav>
  `
})
export class DfDemoTabsetNavigationMatching {
  private readonly router = inject(Router);
  readonly url = computed(() => this.router.lastSuccessfulNavigation()?.finalUrl?.toString());
}
