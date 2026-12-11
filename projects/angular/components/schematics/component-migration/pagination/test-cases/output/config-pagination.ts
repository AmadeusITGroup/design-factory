import { inject } from '@angular/core';
// TODO(df-migration pagination.config): [human] NgbPaginationConfig has no one-to-one replacement. Move behavioral defaults to explicit inputs; provideDfPaginationConfig only configures accessible labels.
import { NgbPaginationConfig as PaginationConfig } from '@ng-bootstrap/ng-bootstrap/pagination';

export function configurePagination() {
  const config = inject(PaginationConfig);
  config.pageSize = 25;
  config.maxSize = 5;
  config.boundaryLinks = true;
}
