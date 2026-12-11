import {
  booleanAttribute,
  Component,
  computed,
  effect,
  ElementRef,
  inject,
  input,
  linkedSignal,
  untracked,
  viewChild
} from '@angular/core';
import { DfNumberInput } from '@design-factory/angular/input';
import { DfPaginationBase, DfPaginationControl, DF_PAGINATION_INPUT_I18N_DEFAULTS } from './pagination.base';
import { isActive, Params, Router, UrlTree } from '@angular/router';
import { generateId } from '@design-factory/core/utils/id';

/**
 * Used to navigate long content separated into multiple pages.
 *
 * This component provides an input-based pagination interface, allowing users to navigate through pages by entering the page number directly and synchronizes its state with the route.
 *
 * Provide the `pageRoute` input to specify the route information for each page.
 *
 * @since 22.1
 */
@Component({
  selector: 'df-pagination-routed-input',
  template: `
    <div
      class="df-pagination-list"
      role="list"
      [class.df-pagination-list-disabled]="disabled()"
      [class.df-pagination-list-sm]="size() === 'sm'"
      [class.df-pagination-list-lg]="size() === 'lg'"
    >
      @if (boundaryLinks()) {
        <df-pagination-control
          mode="first"
          [pageRoute]="pageRoute()"
          [focusFallback]="paginationInputElement().nativeElement"
        />
      }
      <df-pagination-control
        mode="previous"
        [pageRoute]="pageRoute()"
        [focusFallback]="paginationInputElement().nativeElement"
      />
      <div class="df-pagination-item df-pagination-input-container" role="listitem">
        <span class="df-pagination-input-prefix">{{ state.inputPrefixLabel() }}</span>
        <input
          class="df-pagination-input"
          dfNumberInput
          [value]="updatedPage()"
          (valueChange)="setUpdatedValue($event)"
          [dfSize]="size()"
          [size]="maxDigits()"
          inputmode="numeric"
          [attr.aria-label]="state.inputPrefixLabel()"
          [disabled]="disabled()"
          [readonly]="readonly()"
          [id]="id()"
          (blur)="saveValue()"
          (keyup.enter)="saveValue()"
          #paginationInput
        />
        <span class="df-pagination-input-suffix">{{ state.inputSuffixLabel() }}</span>
      </div>
      <df-pagination-control
        mode="next"
        [pageRoute]="pageRoute()"
        [focusFallback]="paginationInputElement().nativeElement"
      />
      @if (boundaryLinks()) {
        <df-pagination-control
          mode="last"
          [pageRoute]="pageRoute()"
          [focusFallback]="paginationInputElement().nativeElement"
        />
      }
    </div>
    <div aria-live="polite" class="df-pagination-announcer">{{ state.ariaLiveLabelText() }}</div>
  `,
  imports: [DfNumberInput, DfPaginationControl],
  providers: [{ provide: DfPaginationBase, useExisting: DfPaginationRoutedInput }],
  host: {
    '[attr.id]': 'null'
  }
})
export class DfPaginationRoutedInput extends DfPaginationBase {
  /**
   * A function that returns the route information for a given page number.
   */
  readonly pageRoute =
    input.required<(page: number) => { url: UrlTree | string | readonly any[]; queryParams?: Params }>();

  /**
   * The updated page number, linked to the current page model.
   * We have this intermediary signal to handle updates before committing them to the main page model, as users need to focus out or press enter to confirm their input.
   */
  private readonly updatedPage = linkedSignal(() => this.state.page());

  /**
   * Whether the pagination component is read-only.
   */
  readonly readonly = input<boolean>(false, { transform: booleanAttribute });

  /** @internal */
  protected override readonly disabledControl = computed(() => this.disabled() || this.readonly());

  /**
   * The accessible label for the input prefix.
   */
  readonly inputPrefixLabel = input<string>();
  /**
   * The accessible label for the input suffix.
   */
  readonly inputSuffixLabel = input<(pageCount: number) => string>();

  /**
   * The unique ID applied to the input element.
   *
   * @defaultValue `'dfId-[number]'`
   */
  readonly id = input(generateId());

  /**
   * The maximum number of digits required to represent the total number of pages.
   * Used to reserve enough space for the input field to display the page number correctly while keeping it tiny and visually consistent.
   */
  private readonly maxDigits = computed(() => Math.floor(Math.log10(this.state.pageCount())) + 1);

  protected readonly paginationInputElement = viewChild.required<string, ElementRef<HTMLInputElement>>(
    'paginationInput',
    { read: ElementRef }
  );

  private readonly router = inject(Router);
  private readonly lastSuccessfulUrl = computed(() => this.router.lastSuccessfulNavigation()?.finalUrl?.toString());

  protected setUpdatedValue(page: number | null) {
    if (page !== null) {
      this.updatedPage.set(page);
    }
  }

  protected saveValue(navigate = true) {
    const previousPage = this.state.page();
    this.api.select(this.updatedPage());
    // potentially the page has not been changed, so we make sure to reset the updatedPage to the current page.
    this.updatedPage.set(this.state.page());
    // potentially the updatedValue has not changed, so we make sure to reset the input field to reflect the current page.
    this.paginationInputElement().nativeElement.value = this.state.page().toString();
    if (navigate && this.state.page() !== previousPage) {
      const pageRouteData = this.pageRoute()(this.state.page());
      const url = pageRouteData.url;
      void this.router.navigateByUrl(
        url instanceof UrlTree
          ? url
          : this.router.createUrlTree(Array.isArray(url) ? url : [url], {
              queryParams: pageRouteData.queryParams,
              queryParamsHandling: 'merge'
            })
      );
    }
  }

  constructor() {
    super(DF_PAGINATION_INPUT_I18N_DEFAULTS);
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
        untracked(() => {
          this.setUpdatedValue(activePage);
          this.saveValue(false);
        });
      }
    });
  }
}
