import { computed } from '@amadeus-it-group/tansu';
import { bindableProp, stateStores, writablesForProps } from '../../utils/stores';
import { clamp, isNumber } from '../../utils/internal/checks';
import { typeBoolean, typeFunction, typeNumber, typeString } from '../../utils/writables';
import type { ConfigValidator, PropsConfig, Widget, WidgetFactory } from '../../types';
import { noop } from '../../utils/func';
import { createWidgetFactory } from '../../utils/widget';

/**
 * Interface representing the common properties and state for a pagination component.
 */
interface PaginationCommonPropsAndState {
  /**
   * The current page.
   *
   * Page numbers start with `1`.
   *
   * @defaultValue `1`
   */
  page: number; // value of the current/init page to display

  /**
   * The label for the "First" page button.
   * for I18n, we suggest to use the global configuration
   * override any configuration parameters provided for this
   *
   * @defaultValue
   * ```ts
   * 'Go to first page'
   * ```
   */
  ariaFirstLabel: string;

  /**
   * The label for the "Previous" page button.
   * for I18n, we suggest to use the global configuration
   * override any configuration parameters provided for this
   *
   * @defaultValue
   * ```ts
   * 'Go to previous page'
   * ```
   */
  ariaPreviousLabel: string;

  /**
   * The label for the "Next" page button.
   * for I18n, we suggest to use the global configuration
   * override any configuration parameters provided for this
   *
   * @defaultValue
   * ```ts
   * 'Go to next page'
   * ```
   */
  ariaNextLabel: string;

  /**
   * The label for the "Last" page button.
   * for I18n, we suggest to use the global configuration
   * override any configuration parameters provided for this
   *
   * @defaultValue
   * ```ts
   * 'Go to last page'
   * ```
   */
  ariaLastLabel: string;

  /**
   * Provide the label for each "Page" page button.
   * This is used for accessibility purposes.
   * for I18n, we suggest to use the global configuration
   * override any configuration parameters provided for this
   * @param processPage - The current page number
   * @param pageCount - The total number of pages
   *
   * @defaultValue
   * ```ts
   * (processPage: number, pageCount: number) => `Go to page ${processPage} of ${pageCount}`
   * ```
   */
  ariaPageLabel: (processPage: number, pageCount: number) => string;

  /**
   * The accessible label for the input prefix.
   */
  inputPrefixLabel: string;
}

/**
 * Interface representing the properties for the Pagination component.
 */
export interface PaginationProps extends PaginationCommonPropsAndState {
  /**
   * The number of items in your paginated collection.
   *
   * Note, that this is not the number of pages. Page numbers are calculated dynamically based on
   * `collectionSize` and `pageSize`.
   *
   * Ex. if you have 100 items in your collection and displaying 20 items per page, you'll end up with 5 pages.
   *
   * Whatever the collectionSize the page number is of minimum 1.
   *
   * @defaultValue `0`
   */
  collectionSize: number;

  /**
   * The number of items per page.
   * @remarks min value is 1
   *
   * @defaultValue `10`
   */
  pageSize: number;

  /**
   * An event fired when the page is changed.
   *
   * Event payload is the number of the newly selected page.
   *
   * Page numbers start with `1`.
   * @defaultValue
   * ```ts
   * () => {}
   * ```
   */
  onPageChange: (page: number) => void;

  /**
   * Provide the label for the aria-live element
   * This is used for accessibility purposes.
   * for I18n, we suggest to use the global configuration
   * override any configuration parameters provided for this
   * @param currentPage - The current page number
   * @param pageCount - The total number of pages
   *
   * @defaultValue
   * ```ts
   * (currentPage: number, pageCount: number) => `Current page is ${currentPage} of ${pageCount}`
   * ```
   */
  ariaLiveLabel: (currentPage: number, pageCount: number) => string;

  /**
   * Whether to display ellipses for truncated page ranges.
   * @defaultValue `true`
   */
  ellipses: boolean;

  /**
   * The maximum number of page links to display.
   * @defaultValue `7`
   */
  maxSize: number;

  /**
   * The accessible label for the input suffix.
   */
  inputSuffixLabel: (pageCount: number) => string;
}

/**
 * Represents the state of the pagination component.
 */
export interface PaginationState extends PaginationCommonPropsAndState {
  /**
   * The number of pages.
   */
  pageCount: number;
  /**
   * The current pages, the number in the Array is the number of the page.
   */
  pages: number[];
  /**
   * The label for each "Page" page link.
   */
  pagesLabel: string[];
  /**
   * The aria-live text
   */
  ariaLiveLabelText: string;

  /**
   * The accessible label for the input suffix.
   */
  inputSuffixLabel: string;
}

/**
 * Interface representing pagination API for navigating through pages.
 */
export interface PaginationApi {
  /**
   * To "go" to a specific page
   * @param page - The page number to select
   */
  select(page: number): void;
  /**
   * To "go" to the first page
   */
  first(): void;
  /**
   * To "go" to the previous page
   */
  previous(): void;
  /**
   * To "go" to the next page
   */
  next(): void;
  /**
   * To "go" to the last page
   */
  last(): void;
}

/**
 * Represents a pagination widget with specific properties, state, API, actions, and directives.
 */
export type PaginationWidget = Widget<PaginationProps, PaginationState, PaginationApi, object>;

const defaultConfig: PaginationProps = {
  page: 1,
  collectionSize: 0,
  pageSize: 10,
  onPageChange: noop,
  ariaPageLabel: (processPage: number, pageCount: number) => `Go to page ${processPage} of ${pageCount}`,
  ariaFirstLabel: 'Go to first page',
  ariaPreviousLabel: 'Go to previous page',
  ariaNextLabel: 'Go to next page',
  ariaLastLabel: 'Go to last page',
  ariaLiveLabel: (currentPage: number, pageCount: number) => `Current page is ${currentPage} of ${pageCount}`,
  ellipses: true,
  maxSize: 7,
  inputPrefixLabel: 'Page',
  inputSuffixLabel: (pageCount: number) => `of ${pageCount}`
};

/**
 * Returns a shallow copy of the default pagination config
 * @returns a copy of the default config
 */
export function getPaginationDefaultConfig(): PaginationProps {
  return { ...defaultConfig };
}

const configValidator: ConfigValidator<PaginationProps> = {
  page: typeNumber,
  collectionSize: typeNumber,
  pageSize: typeNumber,
  onPageChange: typeFunction,
  ariaPageLabel: typeFunction,
  ariaFirstLabel: typeString,
  ariaPreviousLabel: typeString,
  ariaNextLabel: typeString,
  ariaLastLabel: typeString,
  ariaLiveLabel: typeFunction,
  ellipses: typeBoolean,
  maxSize: typeNumber,
  inputPrefixLabel: typeString,
  inputSuffixLabel: typeFunction
};

/**
 * Create a PaginationWidget with given config props
 * @param config - an optional pagination config
 * @returns a PaginationWidget
 */
export const createPagination: WidgetFactory<PaginationWidget> = createWidgetFactory(
  'pagination',
  (config?: PropsConfig<PaginationProps>) => {
    const [
      {
        // dirty inputs that need adjustment:
        page$: _dirtyPage$,
        // clean inputs with value validation:
        collectionSize$,
        pageSize$,
        onPageChange$,
        ariaPageLabel$,
        ariaFirstLabel$,
        ariaLastLabel$,
        ariaNextLabel$,
        ariaPreviousLabel$,
        ariaLiveLabel$,
        ellipses$,
        maxSize$,
        inputSuffixLabel$: _suffixLabelFn$,
        ...stateProps
      },
      patch
    ] = writablesForProps(defaultConfig, config, configValidator);

    // computed
    // nb total of Pages.
    const pageCount$ = computed(() => {
      let pageCount = Math.ceil(collectionSize$() / pageSize$());
      // Here we choose to always display a page when collection size is 0
      if (!isNumber(pageCount) || pageCount < 1) {
        pageCount = 1;
      }
      return pageCount;
    });
    // current page
    const page$ = bindableProp(_dirtyPage$, onPageChange$, (dirtyPage) => clamp(dirtyPage, pageCount$(), 1));

    /**
     * Main computation for the pages array, taking into account the current page, max size, and ellipses.
     *
     * Max size determines the maximum number of page links to display. It is always consistent when max size is less than the total number of pages, whether ellipses are used or not.
     * Meaning that if maxSize = 7 with ellipses, we can display something like: 1 ... 4 5 6 ... 10
     *
     * Ellipsis disappear when the current page is too close to a bound.
     * So if maxSize is 7 and the current page is 2, the ellipsis before the current page will disappear, showing pages like: 1 2 3 4 5 ... 10
     */
    const pages$ = computed(() => {
      const pages: number[] = [];
      const maxSize = maxSize$();
      const pageCount = pageCount$();
      if (maxSize <= 0 || maxSize >= pageCount) {
        for (let i = 1; i <= pageCount; i++) {
          pages.push(i);
        }
        return pages;
      }
      const ellipses = ellipses$();
      const page = page$();
      const min = Math.max(Math.min(page - Math.floor(maxSize / 2), pageCount - maxSize + 1), 1);
      const max = Math.min(min + maxSize - 1, pageCount);
      for (let i = min; i <= max; i++) {
        if (ellipses) {
          if (i === min) {
            pages.push(1);
          } else if (i === min + 1 && i !== 2) {
            pages.push(-2);
          } else if (i === max) {
            pages.push(pageCount);
          } else if (i === max - 1 && i !== pageCount - 1) {
            pages.push(-1);
          } else {
            pages.push(i);
          }
        } else {
          pages.push(i);
        }
      }
      return pages;
    });

    const pagesLabel$ = computed(() => {
      const ariaPageLabel = ariaPageLabel$();
      const pageCount = pageCount$();
      return pages$().map((page) => ariaPageLabel(page, pageCount));
    });

    const ariaLiveLabelText$ = computed(() => ariaLiveLabel$()(page$(), pageCount$()));

    const inputSuffixLabel$ = computed(() => _suffixLabelFn$()(pageCount$()));

    const widget: PaginationWidget = {
      ...stateStores({
        page$,
        pageCount$,
        pages$,
        pagesLabel$,
        ariaFirstLabel$,
        ariaLastLabel$,
        ariaNextLabel$,
        ariaPreviousLabel$,
        ariaPageLabel$,
        ariaLiveLabelText$,
        inputSuffixLabel$,
        ...stateProps
      }),
      patch,
      api: {
        /**
         * Set the current page pageNumber (starting from 1)
         * @param pageNumber - Current page number to set.
         * Value is normalized between 1 and the number of page
         */
        select(pageNumber: number) {
          page$.set(pageNumber);
        },

        /**
         * Select the first page
         */
        first() {
          page$.set(1);
        },

        /**
         * Select the previous page
         */
        previous() {
          page$.update((p) => p - 1);
        },

        /**
         * Select the next page
         */
        next() {
          page$.update((p) => p + 1);
        },

        /**
         * Select the last page
         */
        last() {
          page$.set(pageCount$());
        }
      },
      directives: {}
    };

    return widget;
  }
);
