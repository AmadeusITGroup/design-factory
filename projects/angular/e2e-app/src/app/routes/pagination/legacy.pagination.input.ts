import { booleanAttribute, Component, input, signal } from '@angular/core';
import { NgbPagination, NgbPaginationPages } from '@ng-bootstrap/ng-bootstrap/pagination';

const FILTER_PAG_REGEX = /[^0-9]/g;

@Component({
  imports: [NgbPagination, NgbPaginationPages],
  template: `
    <div class="d-flex flex-column align-items-start">
      <ngb-pagination
        class="d-block"
        [class.with-boundary-links]="boundaryLinks()"
        [collectionSize]="50"
        [boundaryLinks]="boundaryLinks()"
        [(page)]="page"
      >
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
    </div>
  `
})
export class LegacyPaginationInput {
  readonly page = signal(2);

  readonly boundaryLinks = input(false, { transform: booleanAttribute });

  selectPage(page: string) {
    this.page.set(isNaN(parseInt(page, 10)) ? 1 : parseInt(page, 10));
  }

  formatInput(input: HTMLInputElement) {
    input.value = input.value.replace(FILTER_PAG_REGEX, '');
  }
}
