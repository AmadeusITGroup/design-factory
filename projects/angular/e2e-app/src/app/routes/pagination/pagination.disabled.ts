import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfPagination, DfPaginationInput } from '@design-factory/angular/pagination';

@Component({
  imports: [DfButton, DfPagination, DfPaginationInput],
  template: `
    <div class="container">
      <button dfButton appearance="outline">Before</button>
      <df-pagination aria-label="Disabled pagination" id="disabled" collectionSize="70" [(page)]="page" disabled />
      <df-pagination-input
        aria-label="Disabled pagination input"
        id="disabled-input"
        collectionSize="70"
        [(page)]="page"
        disabled
      />
      <button dfButton appearance="outline">After</button>
    </div>
  `,
  styles: `
    .container {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: var(--df-spacing-3);
    }
  `
})
export class PaginationDisabled {
  page = 3;
}
