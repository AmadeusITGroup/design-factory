import { assertInInjectionContext, assertNotInReactiveContext } from '@angular/core';
import type { ToastProps } from '@design-factory/core/components/toast';
import { injectDfComponentConfig, provideDfComponentConfig } from '@design-factory/angular/internals';

/**
 * Configuration options supported by `provideDfToastConfig`.
 *
 * These defaults apply to every `DfToast` instance within the providing injector, unless explicitly overridden on the
 * component itself.
 *
 * @since 22.1
 */
export type DfToastConfig = Pick<ToastProps, 'animated' | 'ariaCloseButtonLabel'>;

/**
 * Toast config key in the global DF component config.
 */
export const TOAST_CONFIG_KEY = 'toast' as const;

/**
 * Provides the configuration for the toast component.
 *
 * @example
 * ```ts
 * @Component({
 *   providers: [provideDfToastConfig({ animated: false, ariaCloseButtonLabel: 'Dismiss notification' })]
 * })
 * export class MyHomeComponent {}
 * ```
 *
 * @param config - Partial configuration or a function that receives the parent configuration and returns a partial configuration.
 *
 * @since 22.1
 */
export const provideDfToastConfig = provideDfComponentConfig<DfToastConfig>(TOAST_CONFIG_KEY);

const injectToastConfig = injectDfComponentConfig<DfToastConfig>(TOAST_CONFIG_KEY);

/**
 * Injects the configuration for the toast component.
 *
 * @remarks Call from an injection context outside any reactive computation; retain and read the returned signal reactively.
 *
 * @example
 * ```ts
 * @Component({
 *   providers: [provideDfToastConfig()]
 * })
 * export class MyToastComponent {
 *   readonly toastConfig = injectDfToastConfig();
 * }
 * ```
 *
 * @returns A writable signal containing the toast configuration.
 *
 * @since 22.1
 */
export const injectDfToastConfig = () => {
  assertNotInReactiveContext(
    injectDfToastConfig,
    'Call it outside the reactive context and reuse the returned signal.'
  );
  assertInInjectionContext(injectDfToastConfig);
  return injectToastConfig();
};
