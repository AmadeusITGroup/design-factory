import { Component, signal } from '@angular/core';
import { NgbPagination, NgbPaginationPages } from '@ng-bootstrap/ng-bootstrap/pagination';

@Component({
  selector: 'app-pagination-owned',
  imports: [NgbPagination, NgbPaginationPages],
  template: `
    <ngb-pagination [collectionSize]="30" [(page)]="currentPage" [boundaryLinks]="true" size="sm">
      <ng-template ngbPaginationPages let-page let-pages="pages">
        @if (pages.length > 0) {
          <li>
            <div class="d-flex flex-nowrap gap-2 px-2">
              <span class="col-form-label-sm px-1" aria-hidden="true">Page</span>
              <input #i type="text" inputmode="numeric" pattern="[0-9]*"
                class="form-control form-control-sm text-center px-1" id="pagination-input"
                [value]="page" (keyup.enter)="selectPage(i.value)" (blur)="selectPage(i.value)"
                (input)="formatInput($any($event).target)" aria-label="Enter a page number" size="1" />
              <span class="col-form-label-sm text-nowrap px-1" aria-hidden="true">of {{ pages.length }}</span>
            </div>
          </li>
        }
      </ng-template>
    </ngb-pagination>
  `
})
export class PaginationOwnedComponent {
  readonly currentPage = signal(2);
  selectPage(page: string) { this.currentPage.set(Number(page) || 1); }
  formatInput(input: HTMLInputElement) { input.value = input.value.replace(/[^0-9]/g, ''); }
}
