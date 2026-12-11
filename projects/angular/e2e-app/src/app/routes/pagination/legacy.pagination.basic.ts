import { booleanAttribute, Component, input, numberAttribute } from '@angular/core';
import { NgbPagination } from '@ng-bootstrap/ng-bootstrap/pagination';

@Component({
  imports: [NgbPagination],
  template: `
    <div class="d-flex flex-column align-items-start">
      <ngb-pagination
        class="d-block"
        [class.with-boundary-links]="boundaryLinks()"
        [collectionSize]="collectionSize()"
        [boundaryLinks]="boundaryLinks()"
        [maxSize]="3"
        [(page)]="page"
        aria-label="Default pagination"
      />
    </div>
  `
})
export class LegacyPaginationBasic {
  page = 2;

  readonly collectionSize = input(50, { transform: (value: unknown) => numberAttribute(value, 50) });
  readonly boundaryLinks = input(false, { transform: booleanAttribute });
}
