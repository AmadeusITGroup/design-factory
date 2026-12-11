import { Component } from '@angular/core';
import { NgbPagination, NgbPaginationPages } from '@ng-bootstrap/ng-bootstrap/pagination';

const FILTER_PAG_REGEX = /[^0-9]/g;

@Component({
  imports: [NgbPagination, NgbPaginationPages],
  template: `
    <div class="d-flex flex-column align-items-start gap-3">
      <button class="btn btn-outline-primary" type="button">Before</button>
      <ngb-pagination id="disabled" class="d-block" [collectionSize]="70" [(page)]="page" [disabled]="true" />
      <ngb-pagination class="d-block" [collectionSize]="70" [(page)]="page" [disabled]="true" aria-disabled="true">
        <ng-template ngbPaginationPages let-page let-pages="pages">
          @if (pages.length > 0) {
            <li>
              <div class="d-flex flex-nowrap gap-2 px-2">
                <span class="col-form-label px-2 prefix-disabled" aria-hidden="true">Page</span>
                <input
                  #input
                  type="text"
                  inputmode="numeric"
                  pattern="[0-9]*"
                  class="form-control text-center px-2"
                  [value]="page"
                  (keyup.enter)="selectPage(input.value)"
                  (blur)="selectPage(input.value)"
                  (input)="formatInput($any($event).target)"
                  aria-label="Enter a number to navigate to a specific page"
                  size="1"
                  disabled
                />
                <span class="col-form-label text-nowrap px-2 suffix-disabled" aria-hidden="true"
                  >of {{ pages.length }}</span
                >
              </div>
            </li>
          }
        </ng-template>
      </ngb-pagination>
      <button class="btn btn-outline-primary" type="button">After</button>
    </div>
  `,
  styles: `
    .prefix-disabled,
    .suffix-disabled {
      color: var(--df-color-disabled-main-foreground);
    }
  `
})
export class LegacyPaginationDisabled {
  page = 3;

  selectPage(page: string) {
    this.page = isNaN(parseInt(page, 10)) ? 1 : parseInt(page, 10);
  }

  formatInput(input: HTMLInputElement) {
    input.value = input.value.replace(FILTER_PAG_REGEX, '');
  }
}
