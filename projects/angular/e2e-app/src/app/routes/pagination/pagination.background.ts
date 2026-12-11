import { Component, signal } from '@angular/core';
import { DfPagination, DfPaginationRouted } from '@design-factory/angular/pagination';

@Component({
  imports: [DfPagination, DfPaginationRouted],
  template: `
    <div class="container">
      <df-pagination [collectionSize]="100" [(page)]="page" aria-label="Default pagination" boundaryLinks />
      <df-pagination-routed
        [collectionSize]="100"
        [pageRoute]="(page) => ({ url: [], queryParams: { page } })"
        aria-label="Default pagination"
        boundaryLinks
      />
    </div>
  `,
  styles: `
    .container {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: var(--df-spacing-3);
      padding: var(--df-spacing-3);
      background-color: chartreuse;
    }
  `
})
export class PaginationBackground {
  readonly page = signal(1);
}
