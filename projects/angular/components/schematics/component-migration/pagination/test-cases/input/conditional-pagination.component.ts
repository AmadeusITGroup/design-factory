import { Component } from '@angular/core';
import { NgbPagination, NgbPaginationPages } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-conditional-pagination',
  template: `
    <ngb-pagination
      aria-label="Result pages"
      [collectionSize]="items.length"
      [pageSize]="pageSize"
      [(page)]="page"
      (pageChange)="trackPaginationUse()"
    >
      @if (pageSize === 1) {
        <ng-template ngbPaginationPages let-page let-pages="pages">
          @if (pages.length > 0) {
            <li class="ngb-custom-pages-item">
              <label i18n="@@pagination.page">Page</label>
              <input #i [value]="page" (blur)="selectPage(i.value)" (keyup.enter)="selectPage(i.value)" />
              <span i18n="@@pagination.of">of {{ pages.length }}</span>
            </li>
          }
        </ng-template>
      }
    </ngb-pagination>
  `,
  imports: [NgbPagination, NgbPaginationPages]
})
export class ConditionalPaginationComponent {
  items = ['First', 'Second'];
  pageSize = 1;
  page = 1;

  selectPage(value: string): void {
    this.page = Number(value);
    this.trackPaginationUse();
  }

  trackPaginationUse(): void {}
}
