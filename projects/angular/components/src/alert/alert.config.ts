import { assertInInjectionContext, assertNotInReactiveContext } from '@angular/core';
import type { AlertProps } from '@design-factory/core/components/alert';
import { injectDfComponentConfig, provideDfComponentConfig } from '@design-factory/angular/internals';

/**
 * Configuration options supported by `provideDfAlertConfig`.
 *
 * These defaults apply to every `DfAlert` instance within the providing injector, unless explicitly overridden on
 * the component itself.
 */
export type DfAlertConfig = Pick<AlertProps, 'animated' | 'ariaCloseButtonLabel' | 'expandLabel' | 'collapseLabel'>;

/**
 * Alert config key in the global DF component config.
 */
export const ALERT_CONFIG_KEY = 'alert' as const;

/**
 * Provides the configuration for the alert component.
 *
 * @example
 * ```ts
 * @Component({
 *   providers: [provideDfAlertConfig({ ariaCloseButtonLabel: 'Close alert' })]
 * })
 * export class MyHomeComponent {}
 * ```
 *
 * @param config - Partial configuration or a function that receives the parent configuration and returns a partial configuration.
 *
 * @since 22.0
 */
export const provideDfAlertConfig = provideDfComponentConfig<DfAlertConfig>(ALERT_CONFIG_KEY);

const injectAlertConfig = injectDfComponentConfig<DfAlertConfig>(ALERT_CONFIG_KEY);

/**
 * Injects the configuration for the alert component.
 *
 * @remarks Call from an injection context outside any reactive computation; retain and read the returned signal reactively.
 *
 * @example
 * ```ts
 * @Component({
 *   providers: [provideDfAlertConfig()]
 * })
 * export class MyAlertComponent {
 *   readonly alertConfig = injectDfAlertConfig();
 * }
 * ```
 *
 * @returns A writable signal containing the alert configuration.
 *
 * @since 22.0
 */
export const injectDfAlertConfig = () => {
  assertNotInReactiveContext(
    injectDfAlertConfig,
    'Call it outside the reactive context and reuse the returned signal.'
  );
  assertInInjectionContext(injectDfAlertConfig);
  return injectAlertConfig();
};
