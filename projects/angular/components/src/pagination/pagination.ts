import { Component, computed, ElementRef, input, viewChildren } from '@angular/core';
import {
  DF_PAGINATION_PAGE_I18N_DEFAULTS,
  DfPaginationBase,
  DfPaginationControl,
  DfPaginationEllipsis
} from './pagination.base';

/**
 * Used to navigate long content separated into multiple pages.
 *
 * This component provides a traditional pagination interface with clickable numbered buttons, direction buttons and optional boundary buttons.
 * This component uses a role navigation and buttons and should be used for tables or other structured content where pagination is needed.
 *
 * For navigation (routing), prefer using the `DfPaginationRouted` component.
 *
 * @since 22.1
 */
@Component({
  selector: 'df-pagination',
  template: `
    <div class="df-pagination-list" role="list" [class.df-pagination-list-disabled]="disabled()">
      @if (boundaryLinks()) {
        <df-pagination-control mode="first" [focusFallback]="firstPageControl()!" />
      }
      <df-pagination-control mode="previous" [focusFallback]="firstPageControl()!" />
      @for (page of state.pages(); track page) {
        @if (page < 0) {
          <df-pagination-ellipsis />
        } @else {
          <div class="df-pagination-item" role="listitem">
            <button
              #pageControl
              type="button"
              class="df-pagination-link"
              [class.df-active]="state.page() === page"
              [disabled]="disabled()"
              [attr.aria-label]="state.ariaPageLabel()(page, state.pageCount())"
              (click)="api.select(page)"
              [attr.aria-current]="state.page() === page ? 'page' : null"
              [class.df-pagination-link-sm]="size() === 'sm'"
              [class.df-pagination-link-lg]="size() === 'lg'"
            >
              {{ page }}
            </button>
          </div>
        }
      }
      <df-pagination-control mode="next" [focusFallback]="lastPageControl()!" />
      @if (boundaryLinks()) {
        <df-pagination-control mode="last" [focusFallback]="lastPageControl()!" />
      }
    </div>
    <div aria-live="polite" class="df-pagination-announcer">{{ state.ariaLiveLabelText() }}</div>
  `,
  imports: [DfPaginationControl, DfPaginationEllipsis],
  providers: [{ provide: DfPaginationBase, useExisting: DfPagination }]
})
export class DfPagination extends DfPaginationBase {
  private readonly pageControls = viewChildren<ElementRef<HTMLElement>>('pageControl');
  protected readonly firstPageControl = computed(() => this.pageControls().at(0)?.nativeElement);
  protected readonly lastPageControl = computed(() => this.pageControls().at(-1)?.nativeElement);

  /**
   * The current page number.
   */
  readonly page = input<number>(1);
  /**
   * The accessible label for each page link.
   */
  readonly ariaPageLabel = input<(processPage: number, pageCount: number) => string>();

  constructor() {
    super(DF_PAGINATION_PAGE_I18N_DEFAULTS);
  }
}
