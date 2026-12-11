import { NgModule } from '@angular/core';
import { NgbPaginationModule as PaginationModule } from '@ng-bootstrap/ng-bootstrap/pagination';
import { NonStandalonePaginationComponent } from './non-standalone-pagination.component';

@NgModule({
  declarations: [NonStandalonePaginationComponent],
  imports: [PaginationModule],
  exports: [NonStandalonePaginationComponent]
})
export class NonStandalonePaginationModule {}
