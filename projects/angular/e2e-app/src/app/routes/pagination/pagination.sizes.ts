import { Component, signal } from '@angular/core';
import {
  DfPagination,
  DfPaginationInput,
  DfPaginationRouted,
  DfPaginationRoutedInput
} from '@design-factory/angular/pagination';

@Component({
  imports: [DfPagination, DfPaginationInput, DfPaginationRouted, DfPaginationRoutedInput],
  template: `
    <div class="container">
      <df-pagination collectionSize="30" [(page)]="page" aria-label="Default pagination sm" size="sm" />
      <df-pagination collectionSize="30" [(page)]="page" aria-label="Default pagination md" />
      <df-pagination collectionSize="30" [(page)]="page" aria-label="Default pagination lg" size="lg" />
      <df-pagination-input
        collectionSize="30"
        [(page)]="page"
        aria-label="Default pagination input sm"
        size="sm"
        boundaryLinks
      />
      <df-pagination-input collectionSize="30" [(page)]="page" aria-label="Default pagination input md" boundaryLinks />
      <df-pagination-input
        collectionSize="30"
        [(page)]="page"
        aria-label="Default pagination input lg"
        size="lg"
        boundaryLinks
      />
      <df-pagination-routed
        collectionSize="30"
        [pageRoute]="(page) => ({ url: [], queryParams: { page } })"
        aria-label="Default pagination routed sm"
        size="sm"
      />
      <df-pagination-routed
        collectionSize="30"
        [pageRoute]="(page) => ({ url: [], queryParams: { page } })"
        aria-label="Default pagination routed md"
      />
      <df-pagination-routed
        collectionSize="30"
        [pageRoute]="(page) => ({ url: [], queryParams: { page } })"
        aria-label="Default pagination routed lg"
        size="lg"
      />
      <df-pagination-routed-input
        collectionSize="30"
        [pageRoute]="(page) => ({ url: [], queryParams: { page } })"
        aria-label="Default pagination routed input sm"
        size="sm"
      />
      <df-pagination-routed-input
        collectionSize="30"
        [pageRoute]="(page) => ({ url: [], queryParams: { page } })"
        aria-label="Default pagination routed input md"
      />
      <df-pagination-routed-input
        collectionSize="30"
        [pageRoute]="(page) => ({ url: [], queryParams: { page } })"
        aria-label="Default pagination routed input lg"
        size="lg"
      />
    </div>
  `,
  styles: `
    .container {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      padding: var(--df-spacing-3);
      gap: var(--df-spacing-3);
    }
  `
})
export class PaginationSizes {
  readonly page = signal(2);
}
