import { DfPagination, DfPaginationInput } from '@design-factory/angular/pagination';
import { NgClass } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-formatted-pagination',
  template: `
    <!-- TODO(df-migration pagination.review): This pagination was migrated automatically. Verify page changes, empty collections, event ordering, layout, and the fixed seven-position page range. -->
    <df-pagination
      aria-label="Numbered pages"
      [collectionSize]="cmdOutputList.length"
    />
    <!-- TODO(df-migration pagination.review): This pagination was migrated automatically. Verify page changes, empty collections, event ordering, layout, and the fixed seven-position page range. -->
    <!-- TODO(df-migration pagination.input-template): The page-entry template was replaced with DfPaginationInput. Built-in numeric validation and blur/Enter commit behavior replace the legacy input handlers. Verify labels, empty-collection visibility, handlers, and internal-input test selectors. -->
    <df-pagination-input
      aria-label="Command output pages"
      [collectionSize]="cmdOutputList.length"
      [pageSize]="1"
      [(page)]="currentPageNo"
      [boundaryLinks]="true"
     [inputPrefixLabel]="'' + ((loading &amp;&amp; 'Tom &amp; Jerry') ?? '')" [inputSuffixLabel]="dfPaginationInputSuffixLabel('of ' + cmdOutputList.length)" id="command-page" [disabled]="(loading ? '' : null) != null" [readonly]="(readOnly ? 'false' : null) != null"></df-pagination-input>
  `,
  imports: [NgClass, DfPagination, DfPaginationInput]
})
export class FormattedPaginationComponent {
  cmdOutputList = ['First command', 'Second command'];
  currentPageNo = 1;
  loading = false;
  readOnly = false;

  protected dfPaginationInputSuffixLabel(label: string): (pageCount: number) => string {
    return () => label;
  }
}
