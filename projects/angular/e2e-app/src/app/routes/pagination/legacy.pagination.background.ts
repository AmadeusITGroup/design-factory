import { Component } from '@angular/core';
import { NgbPagination } from '@ng-bootstrap/ng-bootstrap/pagination';

@Component({
  imports: [NgbPagination],
  template: `
    <div class="d-flex flex-column align-items-start demo-container p-3">
      <ngb-pagination
        class="d-block with-boundary-links"
        [collectionSize]="100"
        [boundaryLinks]="true"
        [maxSize]="3"
        [(page)]="page"
        aria-label="Default pagination"
      />
    </div>
  `,
  styles: `
    .demo-container {
      background-color: chartreuse;
    }
  `
})
export class LegacyPaginationBackground {
  page = 1;
}
