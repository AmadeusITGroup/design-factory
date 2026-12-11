import { Component, input } from '@angular/core';
import { numberAttribute, booleanAttribute } from '@angular/core';
import { DfPaginationRoutedInput } from '@design-factory/angular/pagination';

@Component({
  imports: [DfPaginationRoutedInput],
  template: `
    <div class="container">
      <df-pagination-routed-input
        [collectionSize]="collectionSize()"
        [boundaryLinks]="boundaryLinks()"
        (pageChange)="loadData($event)"
        [pageRoute]="(page) => ({ url: [], queryParams: { page } })"
        aria-label="Default pagination"
      />
    </div>
  `,
  styles: `
    .container {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
    }
  `
})
export class PaginationRoutedInput {
  // callback that is fetching data on the server
  loadData(_page: number) {}

  readonly collectionSize = input(50, { transform: (value: unknown) => numberAttribute(value, 50) });
  readonly boundaryLinks = input(false, { transform: booleanAttribute });
}
