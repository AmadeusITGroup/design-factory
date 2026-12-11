import { Component } from '@angular/core';
import { NgbPagination, NgbPaginationModule } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-mechanical-pagination',
  template: `
    <ngb-pagination
      [(page)]="page"
      [collectionSize]="total"
      [pageSize]="pageSize"
      (pageChange)="onPageSelected($event)"
      [boundaryLinks]="true"
      [maxSize]="5"
      [rotate]="true"
      [ellipses]="false"
      [directionLinks]="false"
      [class.with-boundary-links]="true"
      class="with-boundary-links table-pagination"
      [attr.aria-label]="label"
      data-cy="table-pagination"
      size="sm"
    ></ngb-pagination>
    <ngb-pagination [page]="2" [collectionSize]="100" aria-label="Other pages" />
    <ngb-pagination [collectionSize]="0" />
  `,
  imports: [NgbPagination, NgbPaginationModule]
})
export class MechanicalPaginationComponent {
  page = 1;
  total = 100;
  pageSize = 10;
  label = 'Table pages';
  onPageSelected(_page: number) {}
}
