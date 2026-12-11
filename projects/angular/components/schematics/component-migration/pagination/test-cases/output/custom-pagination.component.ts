// TODO(df-migration pagination.programmatic-api): Pagination queries/types were migrated to the matching DF variant, and resolved selectPage calls were renamed to select. Review remaining instance API usage, direct input-signal access, and synchronous event ordering.
import { DfPagination, DfPaginationInput } from '@design-factory/angular/pagination';
import { Component, ViewChild, viewChild } from '@angular/core';

@Component({
  selector: 'app-custom-pagination',
  template: `
    <!-- TODO(df-migration pagination.review): This pagination was migrated automatically. Verify page changes, empty collections, event ordering, layout, and the fixed seven-position page range. -->
    <!-- TODO(df-migration pagination.input-template): The page-entry template was replaced with DfPaginationInput. Built-in numeric validation and blur/Enter commit behavior replace the legacy input handlers. Verify labels, empty-collection visibility, handlers, and internal-input test selectors. -->
    <!-- TODO(df-migration pagination.input-template): [human] Review removed input hooks/handlers: data-cy="pagination-input", (keyup.enter)="i.blur()", (blur)="page !== +i.value && ngbPageChanged(+i.value)", (input)="formatInput($event.target)". Keep application side effects in pageChange and update tests to the DF input. -->
    <!-- TODO(df-migration pagination.aria-label): [human] A required aria-label was added. Replace "Pagination" with a contextual, localized accessible name. -->
    <df-pagination-input
      #inputPager
      [collectionSize]="collectionSize"
      [pageSize]="pageSize"
      [page]="page"
      (pageChange)="ngbPageChanged($event)"
      [boundaryLinks]="true"
      size="sm"
     aria-label="Pagination" id="current-page"></df-pagination-input>
    <!-- TODO(df-migration pagination.review): This pagination was migrated automatically. Verify page changes, empty collections, event ordering, layout, and the fixed seven-position page range. -->
    <df-pagination #numberedPager aria-label="Numbered pages" [collectionSize]="collectionSize" [(page)]="page" />
  `,
  imports: [DfPagination, DfPaginationInput]
})
export class CustomPaginationComponent {
  @ViewChild('inputPager', { read: DfPaginationInput }) inputPager!: DfPaginationInput;
  numberedPager = viewChild.required<DfPagination, DfPagination>('numberedPager', { read: DfPagination });
  collectionSize = 100;
  pageSize = 10;
  page = 1;
  ngbPageChanged(_page: number) {}
  formatInput(_target: EventTarget | null) {}
  selectPage(page: number) {
    this.inputPager.select(page);
    this.numberedPager().select(page);
  }
}
