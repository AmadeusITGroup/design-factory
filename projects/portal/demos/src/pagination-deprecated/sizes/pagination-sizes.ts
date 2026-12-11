import { Component, signal } from '@angular/core';
import { DfSeparator } from '@design-factory/angular/separator';
import { NgbPagination, NgbPaginationPages } from '@ng-bootstrap/ng-bootstrap/pagination';

const FILTER_PAG_REGEX = /[^0-9]/g;
@Component({
  selector: 'df-demo-pagination-deprecated-sizes',
  templateUrl: './pagination-sizes.html',
  imports: [NgbPagination, NgbPaginationPages, DfSeparator]
})
export class NgbdPaginationDeprecatedSizes {
  readonly currentPage = signal(2);

  selectPage(page: string) {
    this.currentPage.set(isNaN(parseInt(page, 10)) ? 1 : parseInt(page, 10));
  }

  formatInput(input: HTMLInputElement) {
    input.value = input.value.replace(FILTER_PAG_REGEX, '');
  }
}
