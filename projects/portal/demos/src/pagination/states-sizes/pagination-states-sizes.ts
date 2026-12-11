import { Component, signal } from '@angular/core';
import {
  DfPagination,
  DfPaginationInput,
  DfPaginationRouted,
  DfPaginationRoutedInput
} from '@design-factory/angular/pagination';

@Component({
  selector: 'df-demo-pagination-states-sizes',
  template: `
    <div class="d-flex flex-column gap-5 p-5">
      <section>
        <h2 class="h5 mb-3">Small and disabled</h2>
        <df-pagination
          aria-label="Disabled search result pages"
          collectionSize="50"
          pageSize="10"
          [(page)]="disabledPage"
          size="sm"
          disabled
        />
      </section>

      <section>
        <h2 class="h5 mb-3">Read-only input</h2>
        <df-pagination-input
          aria-label="Read-only search result pages"
          collectionSize="100"
          pageSize="10"
          [(page)]="readonlyPage"
          readonly
        />
      </section>

      <section>
        <h2 class="h5 mb-3">Large routed pagination with ellipses</h2>
        <df-pagination-routed
          aria-label="Routed search result pages"
          collectionSize="100"
          pageSize="10"
          [pageRoute]="pageRoute"
          size="lg"
        />
      </section>

      <section>
        <h2 class="h5 mb-3">Small and disabled routed input</h2>
        <df-pagination-routed-input
          aria-label="Disabled routed search result pages"
          collectionSize="100"
          pageSize="10"
          [pageRoute]="pageRoute"
          size="sm"
          disabled
        />
      </section>
    </div>
  `,
  imports: [DfPagination, DfPaginationInput, DfPaginationRouted, DfPaginationRoutedInput]
})
export class DfDemoPaginationStatesSizes {
  readonly disabledPage = signal(3);
  readonly readonlyPage = signal(5);

  readonly pageRoute = (page: number) => ({
    url: [],
    queryParams: { page }
  });
}
