import { Component, signal } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfSeparator } from '@design-factory/angular/separator';
import { NgbPagination } from '@ng-bootstrap/ng-bootstrap/pagination';

@Component({
  selector: 'df-demo-pagination-deprecated-disabled',
  templateUrl: './pagination-disabled.html',
  imports: [NgbPagination, DfButton, DfSeparator]
})
export class NgbdPaginationDeprecatedDisabled {
  readonly page = signal(3);
  readonly isDisabled = signal(true);

  toggleDisabled() {
    this.isDisabled.update((v) => !v);
  }
}
