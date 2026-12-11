import { DfTabLink, DfTabSetNav } from '@design-factory/angular/tabset';
import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-routed-tabset',
  template: `
    <!-- TODO(df-migration tabset.routed): Routed tabs were migrated to df-tabset-nav and dfTabLink: the router now selects the tab. Verify routerLinkActiveOptions for overlapping routes and that the parent route redirects to a default tab. The adjacent router-outlet was removed because df-tabset-nav renders its own. -->
    <df-tabset-nav aria-label="Account sections">
      <!-- TODO(df-migration tabset.routed): (isActiveChange)="onProfileActive($event)" was removed because dfTabLink applies routerLinkActive itself and does not expose isActiveChange; move this logic to router events. -->
      <a dfTabLink routerLink="profile">Profile</a>
      <a dfTabLink [routerLink]="['security']" data-testid="security">Security</a>
    </df-tabset-nav>

    <!-- TODO(df-migration tabset.routed): Routed tabs were migrated to df-tabset-nav and dfTabLink: the router now selects the tab. Verify routerLinkActiveOptions for overlapping routes and that the parent route redirects to a default tab. df-tabset-nav renders its own router-outlet: remove the router-outlet that displayed these routes, or keep it inside a df-tabset-nav-panel bound with [panel]. Removed legacy selection bindings: [activeId]="activeRoute", (navChange)="onNavChange($event)"; move remaining logic to router events or guards. -->
    <!-- TODO(df-migration tabset.aria-label): Add an aria-label or aria-labelledby that names this tab list for assistive technologies. -->
    <df-tabset-nav>
      <a dfTabLink routerLink="orders">Orders</a>
      <a dfTabLink routerLink="invoices">Invoices</a>
    </df-tabset-nav>
    <section class="routed-content">
      <router-outlet />
    </section>
  `,
  imports: [RouterLink, RouterOutlet, DfTabLink, DfTabSetNav]
})
export class RoutedTabsetComponent {
  activeRoute = 'orders';

  onNavChange(_event: unknown) {}

  onProfileActive(_active: boolean) {}
}
