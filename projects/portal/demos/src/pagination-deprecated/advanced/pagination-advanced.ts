import { Component, signal } from '@angular/core';
import { DfSeparator } from '@design-factory/angular/separator';
import { NgbPagination } from '@ng-bootstrap/ng-bootstrap/pagination';

@Component({
  selector: 'df-demo-pagination-deprecated-advanced',
  templateUrl: './pagination-advanced.html',
  imports: [NgbPagination, DfSeparator]
})
export class NgbdPaginationDeprecatedAdvanced {
  readonly page = signal(1);
}
