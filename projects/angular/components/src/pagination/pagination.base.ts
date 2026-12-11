import {
  booleanAttribute,
  Component,
  computed,
  Directive,
  inject,
  input,
  numberAttribute,
  output,
  ViewEncapsulation
} from '@angular/core';
import { AgnosWidgetDirective, callWidgetFactory, useComponentStyles } from '@design-factory/angular/internals';
import {
  createPagination,
  type PaginationProps,
  type PaginationWidget
} from '@design-factory/core/components/pagination';
import { ɵchevronLeft, ɵchevronRight, ɵchevronsLeft, ɵchevronsRight } from '@design-factory/angular/icon';
import { DfIconButton } from '@design-factory/angular/button';
import { Params, RouterLink, UrlTree } from '@angular/router';

/**
 * Hook to apply the shared pagination styles to a component.
 *
 * @internal
 */
@Component({
  selector: 'df-pagination-styles',
  encapsulation: ViewEncapsulation.None,
  styles: "@use '@design-factory/components-styles/pagination';",
  template: ''
})
class DfPaginationStyles {}

/**
 * Hook to apply the shared pagination styles to a component.
 *
 * @internal
 */
function useDfPaginationStyles(): void {
  useComponentStyles(DfPaginationStyles);
}

const DF_PAGINATION_I18N_DEFAULTS = {
  ariaFirstLabel: $localize`:@@df.pagination.ariaFirstLabel:Go to first page`,
  ariaPreviousLabel: $localize`:@@df.pagination.ariaPreviousLabel:Go to previous page`,
  ariaNextLabel: $localize`:@@df.pagination.ariaNextLabel:Go to next page`,
  ariaLastLabel: $localize`:@@df.pagination.ariaLastLabel:Go to last page`,
  ariaLiveLabel: (page: number, pageCount: number) =>
    $localize`:@@df.pagination.ariaLiveLabel:Current page is ${page} of ${pageCount}`
};

export const DF_PAGINATION_PAGE_I18N_DEFAULTS = {
  ariaPageLabel: (page: number, pageCount: number) =>
    $localize`:@@df.pagination.ariaPageLabel:Go to page ${page} of ${pageCount}`
};

export const DF_PAGINATION_INPUT_I18N_DEFAULTS = {
  inputPrefixLabel: $localize`:@@df.pagination.input.prefixLabel:Page`,
  inputSuffixLabel: (pageCount: number) => $localize`:@@df.pagination.input.suffixLabel:of ${pageCount}`
};

/**
 * Shared Angular integration for pagination variants.
 *
 * @internal
 */
@Directive({
  host: {
    class: 'df-pagination',
    role: 'navigation',
    '[attr.aria-label]': 'ariaLabel()',
    '[attr.aria-disabled]': 'disabled() || null'
  }
})
export abstract class DfPaginationBase extends AgnosWidgetDirective<PaginationWidget> {
  /**
   * Accessible name for the pagination group (`aria-label`).
   */
  readonly ariaLabel = input.required<string>({ alias: 'aria-label' });

  /**
   * Event emitted when the current page changes.
   */
  readonly pageChange = output<number>();

  /**
   * The total number of items in the collection.
   */
  readonly collectionSize = input.required({ transform: numberAttribute });
  /**
   * The number of items displayed per page.
   */
  readonly pageSize = input(10, { transform: numberAttribute });

  /**
   * Whether to show the first and last page links.
   */
  readonly boundaryLinks = input<boolean>(false, { transform: booleanAttribute });

  /**
   * Whether the pagination component is disabled.
   */
  readonly disabled = input<boolean>(false, { transform: booleanAttribute });

  /** @internal */
  protected readonly disabledControl = computed(() => this.disabled());

  /**
   * The size of the pagination component.
   */
  readonly size = input<'sm' | 'md' | 'lg'>('md');

  /**
   * The accessible label for the first page link.
   */
  readonly ariaFirstLabel = input<string>();
  /**
   * The accessible label for the previous page link.
   */
  readonly ariaPreviousLabel = input<string>();
  /**
   * The accessible label for the next page link.
   */
  readonly ariaNextLabel = input<string>();
  /**
   * The accessible label for the last page link.
   */
  readonly ariaLastLabel = input<string>();

  // eslint-disable-next-line @angular-eslint/prefer-inject
  constructor(defaultConfig: Partial<PaginationProps>) {
    super(
      callWidgetFactory(createPagination, {
        defaultConfig: {
          ...DF_PAGINATION_I18N_DEFAULTS,
          ...defaultConfig
        },
        events: {
          onPageChange: (page) => this.pageChange.emit(page)
        }
      })
    );
    useDfPaginationStyles();
  }

  /**
   * Selects the specified page in the pagination component.
   *
   * It updates the current page to the specified page number, even if the pagination is disabled.
   * Note that the selected page will be constrained within the valid page range.
   *
   * @param page the page number to select
   */
  select(page: number) {
    this.api.select(page);
  }
}

/** @internal */
@Component({
  selector: 'df-pagination-control',
  template: `
    @if (tag() === 'button') {
      <button
        dfIconButton
        appearance="text"
        transparent
        [class]="'df-pagination-' + mode()"
        [size]="paginationBase.size()"
        [disabled]="controlDisabled()"
        [icon]="icon()"
        [attr.aria-label]="ariaLabel()"
        (click)="activate()"
      ></button>
    } @else {
      @let routeData = pageRoute()!(controlIndex());
      <a
        dfIconButton
        appearance="text"
        transparent
        [class]="'df-pagination-' + mode()"
        [size]="paginationBase.size()"
        [disabled]="controlDisabled()"
        [icon]="icon()"
        [attr.aria-label]="ariaLabel()"
        [routerLink]="routeData.url"
        [queryParams]="routeData.queryParams"
        (click)="activate()"
        [attr.rel]="anchorRel()"
        queryParamsHandling="merge"
      ></a>
    }
  `,
  host: {
    class: 'df-pagination-item',
    role: 'listitem'
  },
  imports: [DfIconButton, RouterLink]
})
export class DfPaginationControl {
  readonly mode = input.required<'first' | 'previous' | 'next' | 'last'>();
  readonly pageRoute = input<(page: number) => { url: UrlTree | string | readonly any[]; queryParams?: Params }>();
  readonly focusFallback = input.required<HTMLElement>();
  private readonly icon = computed(() => {
    switch (this.mode()) {
      case 'first':
        return ɵchevronsLeft;
      case 'previous':
        return ɵchevronLeft;
      case 'next':
        return ɵchevronRight;
      case 'last':
        return ɵchevronsRight;
    }
  });
  private readonly paginationBase = inject(DfPaginationBase);
  private readonly tag = computed(() => (this.pageRoute() ? 'link' : 'button'));

  private activate() {
    if (this.controlDisabled()) {
      return;
    }
    this.paginationBase['api'][this.mode()]();
    if (this.controlDisabled()) {
      this.focusFallback().focus();
    }
  }

  private readonly controlDisabled = computed(() => {
    if (this.paginationBase['disabledControl']()) {
      return true;
    }
    switch (this.mode()) {
      case 'first':
      case 'previous':
        return this.paginationBase['state'].page() === 1;
      case 'next':
      case 'last':
        return this.paginationBase['state'].page() === this.paginationBase['state'].pageCount();
    }
  });
  private readonly controlIndex = computed(() => {
    switch (this.mode()) {
      case 'first':
        return 1;
      case 'previous':
        return Math.max(1, this.paginationBase['state'].page() - 1);
      case 'next':
        return Math.min(this.paginationBase['state'].pageCount(), this.paginationBase['state'].page() + 1);
      case 'last':
        return this.paginationBase['state'].pageCount();
    }
  });
  private readonly anchorRel = computed(() => {
    switch (this.mode()) {
      case 'previous':
        return 'prev';
      case 'next':
        return 'next';
      default:
        return null;
    }
  });
  private readonly ariaLabel = computed(() => {
    return (this.paginationBase['state'] as any)[
      `aria${this.mode().charAt(0).toUpperCase() + this.mode().slice(1)}Label`
    ]();
  });
}

@Component({
  selector: 'df-pagination-ellipsis',
  template: `
    <div
      class="df-pagination-link df-pagination-ellipsis"
      [class.df-pagination-link-sm]="paginationBase.size() === 'sm'"
      [class.df-pagination-link-lg]="paginationBase.size() === 'lg'"
      [class.df-disabled]="paginationBase.disabled()"
    >
      ...
    </div>
  `,
  host: {
    class: 'df-pagination-item',
    ['aria-hidden']: 'true'
  }
})
export class DfPaginationEllipsis {
  private readonly paginationBase = inject(DfPaginationBase);
}
