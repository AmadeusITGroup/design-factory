import { NgClass } from '@angular/common';
import { Component } from '@angular/core';
import { NgbPagination, NgbPaginationPages } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-formatted-pagination',
  template: `
    <ngb-pagination
      aria-label="Numbered pages"
      [collectionSize]="cmdOutputList.length"
      [ngClass]="{ 'with-boundary-links': true }"
    />
    <ngb-pagination
      aria-label="Command output pages"
      [collectionSize]="cmdOutputList.length"
      [pageSize]="1"
      [(page)]="currentPageNo"
      [boundaryLinks]="true"
    >
      <ng-template ngbPaginationPages let-page let-pages="pages">
        <label for="command-page">{{ loading &amp;&amp; 'Tom &amp; Jerry' }}</label>
        <input
          id="command-page"
          [value]="page"
          [attr.disabled]="loading ? '' : null"
          [attr.readonly]="readOnly ? 'false' : null"
        />
        <span>
                          of {{ cmdOutputList.length }}
        </span>
      </ng-template>
    </ngb-pagination>
  `,
  imports: [NgClass, NgbPagination, NgbPaginationPages]
})
export class FormattedPaginationComponent {
  cmdOutputList = ['First command', 'Second command'];
  currentPageNo = 1;
  loading = false;
  readOnly = false;
}
