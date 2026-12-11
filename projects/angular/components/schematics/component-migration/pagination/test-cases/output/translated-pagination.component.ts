import { Component, Pipe, PipeTransform, input, output } from '@angular/core';
import { NgbPagination, NgbPaginationPages } from '@ng-bootstrap/ng-bootstrap';

@Pipe({ name: 'translate' })
export class PaginationTranslatePipe implements PipeTransform {
  transform(key: string, parameters?: { totalNumberOfPages: number }): string {
    if (key === 'COMMON.PAGINATION.PAGE') {
      return 'Page';
    }
    if (key === 'COMMON.PAGINATION.OF_ITEMS' && parameters) {
      return `of ${parameters.totalNumberOfPages}`;
    }
    throw new Error(`Unsupported fixture translation: ${key}`);
  }
}

@Component({
  selector: 'app-translated-pagination',
  templateUrl: './translated-pagination.component.html',
  imports: [NgbPagination, NgbPaginationPages, PaginationTranslatePipe]
})
export class TranslatedPaginationComponent {
  readonly id = input.required<string>();
  readonly page = input.required<number>();
  readonly pageSize = input.required<number>();
  readonly collectionSize = input.required<number>();
  readonly ngbPageChanged = output<number>();

  formatInput(target: EventTarget | null): void {
    if (target instanceof HTMLInputElement) {
      target.value = target.value.replace(/\D/g, '');
    }
  }
}
