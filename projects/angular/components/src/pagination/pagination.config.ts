import { assertInInjectionContext, assertNotInReactiveContext } from '@angular/core';
import type { PaginationProps } from '@design-factory/core/components/pagination';
import { injectDfComponentConfig, provideDfComponentConfig } from '@design-factory/angular/internals';

/**
 * Configuration options supported by `provideDfPaginationConfig`.
 *
 * These defaults apply to every `DfPagination` instance within the providing injector, unless explicitly overridden on
 * the component itself.
 *
 * @since 22.1
 */
export type DfPaginationConfig = Pick<
  PaginationProps,
  'ariaFirstLabel' | 'ariaPreviousLabel' | 'ariaNextLabel' | 'ariaLastLabel' | 'ariaPageLabel' | 'ariaLiveLabel'
>;

/**
 * Pagination config key in the global DF component config.
 */
const PAGINATION_CONFIG_KEY = 'pagination' as const;

/**
 * Provides the configuration for the pagination component.
 *
 * @example
 * ```ts
 * @Component({
 *   providers: [provideDfPaginationConfig({ ariaFirstLabel: 'Go to first page' })]
 * })
 * export class MyHomeComponent {}
 * ```
 *
 * @param config - Partial configuration or a function that receives the parent configuration and returns a partial configuration.
 *
 * @since 22.1
 */
export const provideDfPaginationConfig = provideDfComponentConfig<DfPaginationConfig>(PAGINATION_CONFIG_KEY);

const injectPaginationConfig = injectDfComponentConfig<DfPaginationConfig>(PAGINATION_CONFIG_KEY);

/**
 * Injects the configuration for the pagination component.
 *
 * @remarks Call from an injection context outside any reactive computation; retain and read the returned signal reactively.
 *
 * @example
 * ```ts
 * @Component({
 *   providers: [provideDfPaginationConfig()]
 * })
 * export class MyPaginationComponent {
 *   readonly paginationConfig = injectDfPaginationConfig();
 * }
 * ```
 *
 * @returns A writable signal containing the pagination configuration.
 *
 * @since 22.1
 */
export const injectDfPaginationConfig = () => {
  assertNotInReactiveContext(
    injectDfPaginationConfig,
    'Call it outside the reactive context and reuse the returned signal.'
  );
  assertInInjectionContext(injectDfPaginationConfig);
  return injectPaginationConfig();
};
