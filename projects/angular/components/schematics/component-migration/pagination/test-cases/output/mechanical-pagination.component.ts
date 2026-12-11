import { DfPagination } from '@design-factory/angular/pagination';
import { Component } from '@angular/core';

@Component({
  selector: 'app-mechanical-pagination',
  template: `
    <!-- TODO(df-migration pagination.review): This pagination was migrated automatically. Verify page changes, empty collections, event ordering, layout, and the fixed seven-position page range. -->
    <!-- TODO(df-migration pagination.page-range): Removed unsupported legacy settings: [maxSize]="5", [rotate]="true", [ellipses]="false", [directionLinks]="false". DF always renders direction controls and a fixed seven-position range with ellipses; verify the intended behavior. -->
    <df-pagination
      [(page)]="page"
      [collectionSize]="total"
      [pageSize]="pageSize"
      (pageChange)="onPageSelected($event)"
      [boundaryLinks]="true"
      class="table-pagination"
      [aria-label]="label"
      data-cy="table-pagination"
      size="sm"
    ></df-pagination>
    <!-- TODO(df-migration pagination.review): This pagination was migrated automatically. Verify page changes, empty collections, event ordering, layout, and the fixed seven-position page range. -->
    <df-pagination [page]="2" [collectionSize]="100" aria-label="Other pages" />
    <!-- TODO(df-migration pagination.review): This pagination was migrated automatically. Verify page changes, empty collections, event ordering, layout, and the fixed seven-position page range. -->
    <!-- TODO(df-migration pagination.aria-label): [human] A required aria-label was added. Replace "Pagination" with a contextual, localized accessible name. -->
    <df-pagination [collectionSize]="0"  aria-label="Pagination"/>
  `,
  imports: [DfPagination]
})
export class MechanicalPaginationComponent {
  page = 1;
  total = 100;
  pageSize = 10;
  label = 'Table pages';
  onPageSelected(_page: number) {}
}
