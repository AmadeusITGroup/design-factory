import { Component, signal } from '@angular/core';
import { DfPagination } from '@design-factory/angular/pagination';

@Component({
  selector: 'df-demo-pagination-basic',
  template: ` <df-pagination aria-label="Search result pages" collectionSize="50" pageSize="10" [(page)]="page" /> `,
  imports: [DfPagination]
})
export class DfDemoPaginationBasic {
  readonly page = signal(1);
}
