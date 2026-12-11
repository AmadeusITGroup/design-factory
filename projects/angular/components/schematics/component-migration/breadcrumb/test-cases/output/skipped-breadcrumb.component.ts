import { DfBreadcrumb, DfBreadcrumbItem, DfBreadcrumbLink } from '@design-factory/angular/breadcrumb';
import { Component } from '@angular/core';

@Component({
  selector: 'app-skipped-breadcrumb',
  template: `
    <!-- TODO(df-migration breadcrumb.review): This breadcrumb was migrated automatically. Verify structure, links, current-page detection, and responsive behavior. -->
    <!-- TODO(df-migration breadcrumb.dynamic-current-page): [human] Breadcrumb has dynamic items; the last df-breadcrumb-item is detected as the current page automatically. Verify current-page logic and item order. -->
    <!-- TODO(df-migration breadcrumb.aria-label): [human] Confirm the breadcrumb accessible name (aria-label). -->
    <df-breadcrumb aria-label="Breadcrumb">
      <df-breadcrumb-item><a href="/home" dfBreadcrumbLink>Home</a></df-breadcrumb-item>
      @for (item of items; track item) {
        <df-breadcrumb-item>{{ item }}</df-breadcrumb-item>
      }
    </df-breadcrumb>

    <!-- TODO(df-migration breadcrumb.review): This breadcrumb was migrated automatically. Verify structure, links, current-page detection, and responsive behavior. -->
    <!-- TODO(df-migration breadcrumb.dynamic-current-page): [human] Breadcrumb has dynamic items; the last df-breadcrumb-item is detected as the current page automatically. Verify current-page logic and item order. -->
    <!-- TODO(df-migration breadcrumb.aria-label): [human] Confirm the breadcrumb accessible name (aria-label). -->
    <df-breadcrumb aria-label="Breadcrumb">
      <df-breadcrumb-item><a href="/home" dfBreadcrumbLink>Home</a></df-breadcrumb-item>
      @for (item of items; track item) {
        <df-breadcrumb-item><a [href]="item.url" dfBreadcrumbLink>{{ item.label }}</a></df-breadcrumb-item>
      }
      <df-breadcrumb-item>{{ menuLabel() }}</df-breadcrumb-item>
    </df-breadcrumb>

    <!-- TODO(df-migration breadcrumb.review): This breadcrumb was migrated automatically. Verify structure, links, current-page detection, and responsive behavior. -->
    <!-- TODO(df-migration breadcrumb.dynamic-current-page): [human] Breadcrumb has dynamic items; the last df-breadcrumb-item is detected as the current page automatically. Verify current-page logic and item order. -->
    <!-- TODO(df-migration breadcrumb.aria-label): [human] Confirm the breadcrumb accessible name (aria-label). -->
    <df-breadcrumb aria-label="Breadcrumb">
      <df-breadcrumb-item><a href="/level1" dfBreadcrumbLink>Level 1</a></df-breadcrumb-item>
    </df-breadcrumb>

    <!-- TODO(df-migration breadcrumb.review): This breadcrumb was migrated automatically. Verify structure, links, current-page detection, and responsive behavior. -->
    <!-- TODO(df-migration breadcrumb.dynamic-current-page): [human] Breadcrumb has dynamic items; the last df-breadcrumb-item is detected as the current page automatically. Verify current-page logic and item order. -->
    <!-- TODO(df-migration breadcrumb.aria-label): [human] Confirm the breadcrumb accessible name (aria-label). -->
    <df-breadcrumb aria-label="Breadcrumb">
      <!-- TODO(df-migration breadcrumb.dynamic-active): [human] Active state is dynamic ([ngClass]/[class]). The last df-breadcrumb-item is detected as the current page automatically; remove the redundant active-related part of the binding. -->
      <df-breadcrumb-item [ngClass]="{ active: last, disabled: isDisabled }"><a href="/level2" dfBreadcrumbLink>Level 2</a></df-breadcrumb-item>
    </df-breadcrumb>

    <!-- TODO(df-migration breadcrumb.non-navigation): [human] This breadcrumb markup is used for non-navigation (e.g. a stepper with disabled items). df-breadcrumb has no step/disabled semantics; reassess manually. -->
    <ul class="breadcrumb">
      <li class="breadcrumb-item disabled">Search</li>
      <li class="breadcrumb-item active">Select</li>
    </ul>

    <!-- TODO(df-migration breadcrumb.dynamic-structure): [human] Breadcrumb uses dynamic or generated items (@for/@if/structural directives). Migrate to df-breadcrumb manually; see guide. -->
    <ul class="breadcrumb" [ngClass]="containerClass">
      <li class="breadcrumb-item"><a href="/home">Home</a></li>
    </ul>

    <!-- TODO(df-migration breadcrumb.dynamic-structure): [human] Breadcrumb uses dynamic or generated items (@for/@if/structural directives). Migrate to df-breadcrumb manually; see guide. -->
    <ul [class]="'breadcrumb' + extraClass">
      <li class="breadcrumb-item"><a href="/home">Home</a></li>
    </ul>
  `,
  imports: [DfBreadcrumb, DfBreadcrumbItem, DfBreadcrumbLink]
})
export class SkippedBreadcrumbComponent {
  items: string[] = [];
  last = true;
  isDisabled = false;
  containerClass = '';
  extraClass = '';
  menuLabel = () => 'Current';
}
