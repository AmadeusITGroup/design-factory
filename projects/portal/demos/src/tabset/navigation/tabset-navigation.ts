import { Component, computed, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { DfIcon } from '@design-factory/angular/icon';
import { DfTabLink, DfTabSetNav } from '@design-factory/angular/tabset';
export { childRoutes } from './routes';

@Component({
  selector: 'df-demo-tabset-navigation',
  host: { class: 'd-block p-5' },
  imports: [DfTabSetNav, DfTabLink, RouterLink, DfIcon],
  template: `
    <p class="mb-5 text-break">
      <strong>Current URL:</strong> <code class="ms-2">{{ url() }}</code>
    </p>
    <df-tabset-nav aria-label="Record navigation">
      <a dfTabLink #summary routerLink="summary">
        <df-icon class="fa-circle-info" [class]="summary.isSelected() ? 'fa-solid' : 'fa-light'" /> Summary
      </a>
      <a dfTabLink routerLink="details">Details</a>
      <a dfTabLink routerLink="history" disabled>History</a>
    </df-tabset-nav>
  `
})
export class DfDemoTabsetNavigation {
  private readonly router = inject(Router);
  readonly url = computed(() => this.router.lastSuccessfulNavigation()?.finalUrl?.toString());
}
