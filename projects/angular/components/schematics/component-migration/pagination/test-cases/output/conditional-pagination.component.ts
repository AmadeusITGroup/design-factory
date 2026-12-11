import { DfPaginationInput } from '@design-factory/angular/pagination';
import { Component } from '@angular/core';

@Component({
  selector: 'app-conditional-pagination',
  template: `
    <!-- TODO(df-migration pagination.review): This pagination was migrated automatically. Verify page changes, empty collections, event ordering, layout, and the fixed seven-position page range. -->
    <!-- TODO(df-migration pagination.input-template): The page-entry template was replaced with DfPaginationInput. Built-in numeric validation and blur/Enter commit behavior replace the legacy input handlers. Verify labels, empty-collection visibility, handlers, and internal-input test selectors. -->
    <!-- TODO(df-migration pagination.input-template): [human] DfPaginationInput now replaces the conditional page-entry template. Review original conditions: pageSize === 1. If they selected input versus numbered pagination, render DfPaginationInput and DfPagination in the corresponding branches; do not hide the entire pagination unintentionally. -->
    <!-- TODO(df-migration pagination.input-template): [human] Preserve Angular label localization on DfPaginationInput. Move the suffix translation to an inputSuffixLabel callback using its pageCount (for example with $localize), retaining message IDs and placeholders. Original labels: <label i18n="@@pagination.page">Page</label> <span i18n="@@pagination.of">of {{ pages.length }}</span> -->
    <!-- TODO(df-migration pagination.input-template): [human] Review removed input hooks/handlers: (blur)="selectPage(i.value)", (keyup.enter)="selectPage(i.value)". Keep application side effects in pageChange and update tests to the DF input. -->
    <df-pagination-input
      aria-label="Result pages"
      [collectionSize]="items.length"
      [pageSize]="pageSize"
      [(page)]="page"
      (pageChange)="trackPaginationUse()"
     inputPrefixLabel="Page" i18n-inputPrefixLabel="@@pagination.page"></df-pagination-input>
  `,
  imports: [DfPaginationInput]
})
export class ConditionalPaginationComponent {
  items = ['First', 'Second'];
  pageSize = 1;
  page = 1;

  selectPage(value: string): void {
    this.page = Number(value);
    this.trackPaginationUse();
  }

  trackPaginationUse(): void {}
}
