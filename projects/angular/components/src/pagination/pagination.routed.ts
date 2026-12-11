import { Component, computed, Directive, effect, ElementRef, inject, input, viewChildren } from '@angular/core';
import { ɵDfButtonHost } from '@design-factory/angular/button';
import { Params, UrlTree, RouterLink, Router, isActive } from '@angular/router';
import {
  DF_PAGINATION_PAGE_I18N_DEFAULTS,
  DfPaginationBase,
  DfPaginationControl,
  DfPaginationEllipsis
} from './pagination.base';

/** @internal */
@Directive({
  selector: 'a[dfPaginationRoutedLink]',
  hostDirectives: [{ directive: ɵDfButtonHost, inputs: ['disabled'] }]
})
export class DfPaginationRoutedLink {}

/**
 * Used to navigate long content separated into multiple pages.
 *
 * This component provides a traditional pagination interface with numbered links, direction links and optional boundary links.
 * This component uses a role navigation and links and synchronizes its state with the route.
 *
 * Provide the `pageRoute` input to specify the route information for each page.
 *
 * @since 22.1
 */
@Component({
  selector: 'df-pagination-routed',
  template: `
    <div class="df-pagination-list" role="list" [class.df-pagination-list-disabled]="disabled()">
      @if (boundaryLinks()) {
        <df-pagination-control mode="first" [pageRoute]="pageRoute()" [focusFallback]="firstPageControl()!" />
      }
      <df-pagination-control mode="previous" [pageRoute]="pageRoute()" [focusFallback]="firstPageControl()!" />
      @for (page of state.pages(); track page) {
        @if (page < 0) {
          <df-pagination-ellipsis />
        } @else {
          <div class="df-pagination-item" role="listitem">
            <a
              #pageControl
              class="df-pagination-link"
              [class.df-active]="state.page() === page"
              dfPaginationRoutedLink
              [disabled]="disabled()"
              [attr.aria-label]="state.ariaPageLabel()(page, state.pageCount())"
              [routerLink]="pageRoute()(page).url"
              [queryParams]="pageRoute()(page).queryParams"
              queryParamsHandling="merge"
              [attr.aria-current]="state.page() === page ? 'page' : null"
              [class.df-pagination-link-sm]="size() === 'sm'"
              [class.df-pagination-link-lg]="size() === 'lg'"
              [attr.rel]="state.page() === page - 1 ? 'next' : state.page() === page + 1 ? 'prev' : null"
              (click)="api.select(page)"
            >
              {{ page }}
            </a>
          </div>
        }
      }
      <df-pagination-control mode="next" [pageRoute]="pageRoute()" [focusFallback]="lastPageControl()!" />
      @if (boundaryLinks()) {
        <df-pagination-control mode="last" [pageRoute]="pageRoute()" [focusFallback]="lastPageControl()!" />
      }
    </div>
    <div aria-live="polite" class="df-pagination-announcer">{{ state.ariaLiveLabelText() }}</div>
  `,
  imports: [RouterLink, DfPaginationRoutedLink, DfPaginationControl, DfPaginationEllipsis],
  providers: [{ provide: DfPaginationBase, useExisting: DfPaginationRouted }]
})
export class DfPaginationRouted extends DfPaginationBase {
  private readonly pageControls = viewChildren<ElementRef<HTMLElement>>('pageControl');
  protected readonly firstPageControl = computed(() => this.pageControls().at(0)?.nativeElement);
  protected readonly lastPageControl = computed(() => this.pageControls().at(-1)?.nativeElement);

  /**
   * A function that returns the route information for a given page number.
   */
  readonly pageRoute =
    input.required<(page: number) => { url: UrlTree | string | readonly any[]; queryParams?: Params }>();

  /**
   * The accessible label for each page link.
   */
  readonly ariaPageLabel = input<(processPage: number, pageCount: number) => string>();

  private readonly router = inject(Router);
  private readonly lastSuccessfulUrl = computed(() => this.router.lastSuccessfulNavigation()?.finalUrl?.toString());

  constructor() {
    super(DF_PAGINATION_PAGE_I18N_DEFAULTS);
    effect(() => {
      if (!this.lastSuccessfulUrl()) {
        return;
      }
      const pageRoute = this.pageRoute();
      const pages = Array.from({ length: this.state.pageCount() }, (_, i) => i + 1);
      const activePage = pages.find((page) => {
        const pageRouteData = pageRoute(page);
        const url = pageRouteData.url;
        return isActive(
          url instanceof UrlTree
            ? url
            : this.router.createUrlTree(Array.isArray(url) ? url : [url], { queryParams: pageRouteData.queryParams }),
          this.router
        )();
      });
      if (activePage) {
        this.api.select(activePage);
      }
    });
  }
}
