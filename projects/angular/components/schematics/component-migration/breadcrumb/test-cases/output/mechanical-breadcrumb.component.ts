import { DfBreadcrumb, DfBreadcrumbItem, DfBreadcrumbLink } from '@design-factory/angular/breadcrumb';
import { Component } from '@angular/core';

@Component({
  selector: 'app-mechanical-breadcrumb',
  template: `
      <!-- TODO(df-migration breadcrumb.review): This breadcrumb was migrated automatically. Verify structure, links, current-page detection, and responsive behavior. -->
      <!-- TODO(df-migration breadcrumb.previous-level): [human] Legacy "Previous Level" back-arrow item was removed. df-breadcrumb renders the mobile back-arrow automatically via dfBreadcrumbLink; verify the behavior. -->
      <df-breadcrumb aria-label="Breadcrumb example">
        <df-breadcrumb-item><a href="/level1" dfBreadcrumbLink>Level 1</a></df-breadcrumb-item>
        <df-breadcrumb-item><a href="/level2" dfBreadcrumbLink>Level 2</a></df-breadcrumb-item>
        <df-breadcrumb-item>Current Page</df-breadcrumb-item>
      </df-breadcrumb>

    <nav
      aria-label="Account breadcrumb"
      class="breadcrumb-navigation"
      id="account-breadcrumb"
      trackingDirective
      [attr.data-section]="section"
      (click)="trackBreadcrumb()"
      #accountBreadcrumb>
      <!-- TODO(df-migration breadcrumb.review): This breadcrumb was migrated automatically. Verify structure, links, current-page detection, and responsive behavior. -->
      <!-- TODO(df-migration breadcrumb.aria-label): [human] Confirm the breadcrumb accessible name (aria-label). -->
      <!-- TODO(df-migration breadcrumb.nav-attributes): [human] The surrounding nav has attributes, bindings, directives, references, or event handlers and was preserved. Review its navigation landmark and move any applicable metadata to df-breadcrumb. -->
      <df-breadcrumb aria-label="Breadcrumb">
        <df-breadcrumb-item><a href="/account" dfBreadcrumbLink>Account</a></df-breadcrumb-item>
        <df-breadcrumb-item>Settings</df-breadcrumb-item>
      </df-breadcrumb>
    </nav>

      <!-- TODO(df-migration breadcrumb.review): This breadcrumb was migrated automatically. Verify structure, links, current-page detection, and responsive behavior. -->
      <df-breadcrumb [attr.aria-label]="'AX.CORE.BREADCRUMB.NAV.LABEL' | translate">
        <df-breadcrumb-item><a href="/level1" dfBreadcrumbLink>Level 1</a></df-breadcrumb-item>
        <df-breadcrumb-item>Level 2</df-breadcrumb-item>
      </df-breadcrumb>

    <!-- TODO(df-migration breadcrumb.review): This breadcrumb was migrated automatically. Verify structure, links, current-page detection, and responsive behavior. -->
    <!-- TODO(df-migration breadcrumb.size-variant): [human] Legacy breadcrumb-sm/breadcrumb-lg has no equivalent; size variants were removed. -->
    <!-- TODO(df-migration breadcrumb.aria-label): [human] Confirm the breadcrumb accessible name (aria-label). -->
    <df-breadcrumb aria-label="Breadcrumb">
      <df-breadcrumb-item>
        <a href="/home" dfBreadcrumbLink><span class="fa-light fa-home"></span>Home</a>
      </df-breadcrumb-item>
      <df-breadcrumb-item>
        <span class="fa-light fa-user"></span>Profile
      </df-breadcrumb-item>
    </df-breadcrumb>

    <!-- TODO(df-migration breadcrumb.review): This breadcrumb was migrated automatically. Verify structure, links, current-page detection, and responsive behavior. -->
    <!-- TODO(df-migration breadcrumb.dynamic-current-page): [human] Breadcrumb has dynamic items; the last df-breadcrumb-item is detected as the current page automatically. Verify current-page logic and item order. -->
    <df-breadcrumb aria-label="Account">
      @switch (accountType) {
        @case ('business') {
          <df-breadcrumb-item><a href="/business" dfBreadcrumbLink>Business</a></df-breadcrumb-item>
        }
        @default {
          <df-breadcrumb-item>Personal</df-breadcrumb-item>
        }
      }
    </df-breadcrumb>
  `,
  styleUrl: './mechanical-breadcrumb.component.scss',
  imports: [DfBreadcrumb, DfBreadcrumbItem, DfBreadcrumbLink]
})
export class MechanicalBreadcrumbComponent {}
