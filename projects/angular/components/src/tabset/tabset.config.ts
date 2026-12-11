import { assertInInjectionContext, assertNotInReactiveContext } from '@angular/core';
import { injectDfComponentConfig, provideDfComponentConfig } from '@design-factory/angular/internals';

/**
 * Defaults for `DfTabSet` in the providing injector, unless overridden on the component.
 *
 * @since 22.1
 */
export interface DfTabSetConfig {
  /** Whether `DfTabSet` panel changes animate. Defaults to `true`. */
  animated: boolean;
}

/**
 * `DfTabSet` key in the shared DF component configuration.
 *
 * @since 22.1
 */
export const TABSET_CONFIG_KEY = 'tabset' as const;

/**
 * Provides defaults for `DfTabSet`.
 *
 * @example
 * ```ts
 * @Component({
 *   providers: [provideDfTabSetConfig({ animated: false })]
 * })
 * export class ExampleComponent {}
 * ```
 *
 * @param config - Partial configuration or a function that receives the parent configuration and returns a partial configuration.
 *
 * @since 22.1
 */
export const provideDfTabSetConfig = provideDfComponentConfig<DfTabSetConfig>(TABSET_CONFIG_KEY);

const injectTabSetConfig = injectDfComponentConfig<DfTabSetConfig>(TABSET_CONFIG_KEY);

/**
 * Injects writable `DfTabSet` configuration overrides for the current providing injector.
 *
 * @remarks Call from an injection context outside any reactive computation; retain and read the returned signal reactively.
 *
 * @example
 * ```ts
 * @Component({
 *   providers: [provideDfTabSetConfig()]
 * })
 * export class ExampleComponent {
 *   readonly tabsetConfig = injectDfTabSetConfig();
 * }
 * ```
 *
 * @returns A writable signal containing the local overrides, without inherited or provider defaults.
 *
 * @since 22.1
 */
export const injectDfTabSetConfig = () => {
  assertNotInReactiveContext(
    injectDfTabSetConfig,
    'Call it outside the reactive context and reuse the returned signal.'
  );
  assertInInjectionContext(injectDfTabSetConfig);
  return injectTabSetConfig();
};
