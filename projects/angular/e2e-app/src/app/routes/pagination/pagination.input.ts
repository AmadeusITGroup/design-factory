import { booleanAttribute, Component, input, signal } from '@angular/core';
import { DfPaginationInput } from '@design-factory/angular/pagination';

@Component({
  imports: [DfPaginationInput],
  template: `
    <div class="container">
      <df-pagination-input
        collectionSize="50"
        [boundaryLinks]="boundaryLinks()"
        [(page)]="page"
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
export class PaginationInput {
  readonly page = signal(2);

  readonly boundaryLinks = input(false, { transform: booleanAttribute });
}
