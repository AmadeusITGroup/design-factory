import { Component, input, output } from '@angular/core';
import { NgbPaginationModule } from '@ng-bootstrap/ng-bootstrap/pagination';

@Component({
  selector: 'e2e-legacy-grid-pagination',
  imports: [NgbPaginationModule],
  styles: `
    .pagination-arrow {
      /* Give the generated icon the full link height to center within. */
      block-size: 100%;
    }
  `,
  template: `
    <ngb-pagination
      class="d-block"
      aria-label="Default pagination"
      size="sm"
      [class.with-boundary-links]="boundaryLinks()"
      [boundaryLinks]="boundaryLinks()"
      [collectionSize]="collectionSize()"
      [pageSize]="pageSize()"
      [page]="page()"
      (pageChange)="pageChange.emit($event)"
    >
      <ng-template ngbPaginationFirst><span class="pagination-arrow" aria-hidden="true"></span></ng-template>
      <ng-template ngbPaginationPrevious><span class="pagination-arrow" aria-hidden="true"></span></ng-template>
      <ng-template ngbPaginationNext><span class="pagination-arrow" aria-hidden="true"></span></ng-template>
      <ng-template ngbPaginationLast><span class="pagination-arrow" aria-hidden="true"></span></ng-template>
      <ng-template ngbPaginationPages let-currentPage let-pages="pages">
        @if (pages.length) {
          <li>
            <div class="d-flex align-items-center gap-2 px-2">
              <span aria-hidden="true">Page</span>
              <input
                #pageInput
                type="text"
                inputmode="numeric"
                pattern="[0-9]*"
                class="form-control form-control-sm text-center px-2"
                size="1"
                aria-label="Page number"
                [value]="currentPage"
                (input)="formatInput(pageInput)"
                (blur)="selectPage(pageInput)"
                (keydown.enter)="selectPage(pageInput); $event.preventDefault()"
              />
              <span class="text-nowrap" aria-hidden="true">of {{ pages.length }}</span>
            </div>
          </li>
        }
      </ng-template>
    </ngb-pagination>
  `
})
export class LegacyGridPagination {
  readonly boundaryLinks = input(false);
  readonly collectionSize = input.required<number>();
  readonly pageSize = input.required<number>();
  readonly page = input.required<number>();
  readonly pageChange = output<number>();

  protected formatInput(input: HTMLInputElement) {
    input.value = input.value.replace(/[^0-9]/g, '');
  }

  protected selectPage(input: HTMLInputElement) {
    const page = Number.parseInt(input.value, 10);
    const lastPage = Math.ceil(this.collectionSize() / this.pageSize());
    const nextPage = Number.isNaN(page) ? this.page() : Math.min(Math.max(1, page), lastPage);
    input.value = String(nextPage);
    if (nextPage !== this.page()) {
      this.pageChange.emit(nextPage);
    }
  }
}
