import { Component } from '@angular/core';

const SHARED_IMPORTS = [] as const;

@Component({
  selector: 'app-indirect-breadcrumb',
  template: `
    <!-- TODO(df-migration breadcrumb.review): This breadcrumb was migrated automatically. Verify structure, links, current-page detection, and responsive behavior. -->
    <!-- TODO(df-migration breadcrumb.aria-label): [human] Confirm the breadcrumb accessible name (aria-label). -->
    <df-breadcrumb aria-label="Breadcrumb">
      <df-breadcrumb-item><a href="/home" dfBreadcrumbLink>Home</a></df-breadcrumb-item>
      <df-breadcrumb-item>Current Page</df-breadcrumb-item>
    </df-breadcrumb>
  `,
  // TODO(df-migration breadcrumb.indirect-component-imports): Component imports use an indirect value. Add DfBreadcrumb, DfBreadcrumbItem, and DfBreadcrumbLink after verifying that imports value.
  imports: SHARED_IMPORTS
})
export class IndirectBreadcrumbComponent {}
