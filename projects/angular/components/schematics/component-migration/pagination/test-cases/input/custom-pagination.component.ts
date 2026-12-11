import { Component, ViewChild, viewChild } from '@angular/core';
import { NgbPagination, NgbPaginationPages } from '@ng-bootstrap/ng-bootstrap/pagination';

@Component({
  selector: 'app-custom-pagination',
  template: `
    <ngb-pagination
      #inputPager
      [collectionSize]="collectionSize"
      [pageSize]="pageSize"
      [page]="page"
      (pageChange)="ngbPageChanged($event)"
      [boundaryLinks]="true"
      class="df-custom-pages with-boundary-links"
      size="sm"
    >
      <ng-template ngbPaginationPages let-page let-pages="pages">
        @if (pages.length > 0) {
          <li class="ngb-custom-pages-item">
            <label for="current-page">Page</label>
            <input
              #i
              id="current-page"
              data-cy="pagination-input"
              [value]="page"
              (keyup.enter)="i.blur()"
              (blur)="page !== +i.value && ngbPageChanged(+i.value)"
              (input)="formatInput($event.target)"
            />
            <span>of {{ pages.length }}</span>
          </li>
        }
      </ng-template>
    </ngb-pagination>
    <ngb-pagination #numberedPager aria-label="Numbered pages" [collectionSize]="collectionSize" [(page)]="page" />
  `,
  imports: [NgbPagination, NgbPaginationPages]
})
export class CustomPaginationComponent {
  @ViewChild('inputPager', { read: NgbPagination }) inputPager!: NgbPagination;
  numberedPager = viewChild.required<NgbPagination, NgbPagination>('numberedPager', { read: NgbPagination });
  collectionSize = 100;
  pageSize = 10;
  page = 1;
  ngbPageChanged(_page: number) {}
  formatInput(_target: EventTarget | null) {}
  selectPage(page: number) {
    this.inputPager.selectPage(page);
    this.numberedPager().selectPage(page);
  }
}
