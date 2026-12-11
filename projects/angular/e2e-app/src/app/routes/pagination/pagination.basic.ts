import { Component, input, signal, numberAttribute, booleanAttribute } from '@angular/core';
import { DfPagination } from '@design-factory/angular/pagination';

@Component({
  imports: [DfPagination],
  template: `
    <div class="container">
      <df-pagination
        [collectionSize]="collectionSize()"
        [(page)]="page"
        aria-label="Default pagination"
        [boundaryLinks]="boundaryLinks()"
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
export class PaginationBasic {
  readonly page = signal(2);

  readonly collectionSize = input(50, { transform: (value: unknown) => numberAttribute(value, 50) });
  readonly boundaryLinks = input(false, { transform: booleanAttribute });
}
