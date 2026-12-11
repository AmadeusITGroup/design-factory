import { Component, signal } from '@angular/core';
import { DfPagination } from '@design-factory/angular/pagination';

@Component({
  selector: 'df-demo-pagination-ellipses',
  template: `
    <df-pagination aria-label="Search result pages" collectionSize="100" pageSize="10" [(page)]="page" boundaryLinks />
  `,
  imports: [DfPagination]
})
export class DfDemoPaginationEllipses {
  readonly page = signal(5);
}
