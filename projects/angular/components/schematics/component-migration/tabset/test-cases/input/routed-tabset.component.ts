import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { NgbNavModule } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-routed-tabset',
  template: `
    <ul ngbNav class="nav-tabs" aria-label="Account sections">
      <li ngbNavItem="profile">
        <a ngbNavLink routerLink="profile" data-text="Profile" (isActiveChange)="onProfileActive($event)">Profile</a>
      </li>
      <li ngbNavItem="security">
        <a ngbNavLink [routerLink]="['security']" routerLinkActive="active" data-testid="security">Security</a>
      </li>
    </ul>
    <router-outlet />

    <nav ngbNav #nav="ngbNav" class="nav-tabs" [activeId]="activeRoute" (navChange)="onNavChange($event)">
      <ng-container ngbNavItem="orders">
        <a ngbNavLink routerLink="orders">Orders</a>
      </ng-container>
      <ng-container ngbNavItem="invoices">
        <a ngbNavLink routerLink="invoices">Invoices</a>
      </ng-container>
    </nav>
    <div [ngbNavOutlet]="nav"></div>
    <section class="routed-content">
      <router-outlet />
    </section>
  `,
  imports: [NgbNavModule, RouterLink, RouterOutlet]
})
export class RoutedTabsetComponent {
  activeRoute = 'orders';

  onNavChange(_event: unknown) {}

  onProfileActive(_active: boolean) {}
}
