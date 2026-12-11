import { DfPagination } from '@design-factory/angular/pagination';
import { NgModule } from '@angular/core';
import { NonStandalonePaginationComponent } from './non-standalone-pagination.component';

@NgModule({
  declarations: [NonStandalonePaginationComponent],
  imports: [DfPagination],
  exports: [NonStandalonePaginationComponent]
})
export class NonStandalonePaginationModule {}
