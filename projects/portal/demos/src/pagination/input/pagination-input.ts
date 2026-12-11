import { Component, signal } from '@angular/core';
import { DfPaginationInput } from '@design-factory/angular/pagination';

@Component({
  selector: 'df-demo-pagination-input',
  template: `
    <df-pagination-input
      aria-label="Search result pages"
      collectionSize="500"
      pageSize="10"
      [(page)]="page"
      boundaryLinks
    />
  `,
  imports: [DfPaginationInput]
})
export class DfDemoPaginationInput {
  readonly page = signal(1);
}
