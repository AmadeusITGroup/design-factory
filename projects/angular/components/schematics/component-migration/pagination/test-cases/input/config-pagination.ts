import { inject } from '@angular/core';
import { NgbPaginationConfig as PaginationConfig } from '@ng-bootstrap/ng-bootstrap/pagination';

export function configurePagination() {
  const config = inject(PaginationConfig);
  config.pageSize = 25;
  config.maxSize = 5;
  config.boundaryLinks = true;
}
