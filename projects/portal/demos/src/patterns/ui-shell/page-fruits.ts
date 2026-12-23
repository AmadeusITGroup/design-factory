import { DatePipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { DfBadge, type DfBadgeType } from '@design-factory/angular/badge';
import { DfPaginationRouted } from '@design-factory/angular/pagination';
import { fruits, fruitsPageSize, type UiShellStockStatus } from './data';

const statusBadgeTypes: Record<UiShellStockStatus, DfBadgeType> = {
  'In stock': 'success',
  'Low stock': 'warning',
  'Out of stock': 'danger'
};

@Component({
  imports: [DatePipe, DfBadge, DfPaginationRouted, RouterLink],
  template: `
    <h1 class="h3">Fruits</h1>
    <div class="table-responsive my-5">
      <table class="table align-middle">
        <caption>
          Fruit stock, page
          {{
            page()
          }}
          of
          {{
            pageCount
          }}
        </caption>
        <thead>
          <tr>
            <th scope="col">Name</th>
            <th scope="col">Category</th>
            <th scope="col" class="text-end">Quantity</th>
            <th scope="col">Supplier</th>
            <th scope="col">Last delivery</th>
            <th scope="col">Status</th>
          </tr>
        </thead>
        <tbody>
          @for (fruit of pageFruits(); track fruit.slug) {
            <tr>
              <th scope="row">
                <a [routerLink]="fruit.slug">{{ fruit.name }}</a>
              </th>
              <td>{{ fruit.category }}</td>
              <td class="text-end">{{ fruit.quantityKg }} kg</td>
              <td>{{ fruit.supplier }}</td>
              <td>{{ fruit.lastDelivery | date: 'MMMM d, y' }}</td>
              <td>
                <df-badge class="text-uppercase" [type]="statusBadgeTypes[fruit.status]">{{ fruit.status }}</df-badge>
              </td>
            </tr>
          }
        </tbody>
      </table>
    </div>
    <df-pagination-routed
      aria-label="Fruit stock pages"
      [collectionSize]="fruits.length"
      [pageSize]="pageSize"
      [pageRoute]="pageRoute"
    />
  `
})
export class UiShellFruitsPage {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly queryParamMap = toSignal(this.route.queryParamMap);

  protected readonly fruits = fruits;
  protected readonly pageSize = fruitsPageSize;
  protected readonly pageCount = Math.ceil(fruits.length / fruitsPageSize);
  protected readonly statusBadgeTypes = statusBadgeTypes;

  protected readonly page = computed(() => {
    const page = Number(this.queryParamMap()?.get('page'));
    return Number.isInteger(page) ? Math.min(Math.max(page, 1), this.pageCount) : 1;
  });

  protected readonly pageFruits = computed(() => {
    const start = (this.page() - 1) * this.pageSize;
    return this.fruits.slice(start, start + this.pageSize);
  });

  // Absolute path: the pagination resolves relative commands from the root to find the active page
  private readonly path = this.router.createUrlTree(['.'], { relativeTo: this.route }).toString();
  protected readonly pageRoute = (page: number) => ({ url: this.path, queryParams: { page } });
}
