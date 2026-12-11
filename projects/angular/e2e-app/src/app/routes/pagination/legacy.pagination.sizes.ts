import { Component } from '@angular/core';
import { NgbPagination, NgbPaginationPages } from '@ng-bootstrap/ng-bootstrap/pagination';

const FILTER_PAG_REGEX = /[^0-9]/g;

@Component({
  imports: [NgbPagination, NgbPaginationPages],
  template: `
    <div class="d-flex flex-column align-items-start gap-3 p-3">
      <ngb-pagination class="d-block" [collectionSize]="30" [(page)]="page" size="sm" />
      <ngb-pagination class="d-block" [collectionSize]="30" [(page)]="page" />
      <ngb-pagination class="d-block" [collectionSize]="30" [(page)]="page" size="lg" />

      <ngb-pagination
        class="d-block with-boundary-links"
        [collectionSize]="30"
        [(page)]="page"
        [boundaryLinks]="true"
        size="sm"
      >
        <ng-template ngbPaginationPages let-page let-pages="pages">
          @if (pages.length > 0) {
            <li>
              <div class="d-flex flex-nowrap gap-2 px-2">
                <span class="col-form-label-sm px-1" aria-hidden="true">Page</span>
                <input
                  #input
                  type="text"
                  inputmode="numeric"
                  pattern="[0-9]*"
                  class="form-control form-control-sm text-center px-1"
                  [value]="page"
                  (keyup.enter)="selectPage(input.value)"
                  (blur)="selectPage(input.value)"
                  (input)="formatInput($any($event).target)"
                  aria-label="Enter a number to navigate to a specific page"
                  size="1"
                />
                <span class="col-form-label-sm text-nowrap px-1" aria-hidden="true">of {{ pages.length }}</span>
              </div>
            </li>
          }
        </ng-template>
      </ngb-pagination>

      <ngb-pagination class="d-block with-boundary-links" [collectionSize]="30" [(page)]="page" [boundaryLinks]="true">
        <ng-template ngbPaginationPages let-page let-pages="pages">
          @if (pages.length > 0) {
            <li>
              <div class="d-flex flex-nowrap gap-2 px-2">
                <span class="col-form-label px-2" aria-hidden="true">Page</span>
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
                />
                <span class="col-form-label text-nowrap px-2" aria-hidden="true">of {{ pages.length }}</span>
              </div>
            </li>
          }
        </ng-template>
      </ngb-pagination>

      <ngb-pagination
        class="d-block with-boundary-links"
        [collectionSize]="30"
        [(page)]="page"
        [boundaryLinks]="true"
        size="lg"
      >
        <ng-template ngbPaginationPages let-page let-pages="pages">
          @if (pages.length > 0) {
            <li>
              <div class="d-flex flex-nowrap gap-2 px-2">
                <span class="col-form-label-lg px-3" aria-hidden="true">Page</span>
                <input
                  #input
                  type="text"
                  inputmode="numeric"
                  pattern="[0-9]*"
                  class="form-control form-control-lg text-center px-3"
                  [value]="page"
                  (keyup.enter)="selectPage(input.value)"
                  (blur)="selectPage(input.value)"
                  (input)="formatInput($any($event).target)"
                  aria-label="Enter a number to navigate to a specific page"
                  size="1"
                />
                <span class="col-form-label-lg text-nowrap px-3" aria-hidden="true">of {{ pages.length }}</span>
              </div>
            </li>
          }
        </ng-template>
      </ngb-pagination>
    </div>
  `
})
export class LegacyPaginationSizes {
  page = 2;

  selectPage(page: string) {
    this.page = isNaN(parseInt(page, 10)) ? 1 : parseInt(page, 10);
  }

  formatInput(input: HTMLInputElement) {
    input.value = input.value.replace(FILTER_PAG_REGEX, '');
  }
}
