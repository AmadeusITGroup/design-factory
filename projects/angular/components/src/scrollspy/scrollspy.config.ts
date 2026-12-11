import { assertInInjectionContext, assertNotInReactiveContext } from '@angular/core';
import { injectDfComponentConfig, provideDfComponentConfig } from '@design-factory/angular/internals';

/**
 * Internationalized defaults supported by {@link provideDfScrollSpyConfig}.
 *
 * They apply to every [`DfScrollSpyItem`](#/components/scrollspy/api#DfScrollSpyItem) in the providing
 * injector, unless the item sets its own `statusLabel`.
 */
export type DfScrollSpyConfig = {
  /** The text announced for an item whose `status` is `'error'`. */
  errorStatusLabel: string;
  /** The text announced for an item whose `status` is `'warning'`. */
  warningStatusLabel: string;
};

/** Scroll spy config key in the global DF component config. */
export const SCROLLSPY_CONFIG_KEY = 'scrollspy' as const;

/**
 * Provides internationalized defaults for scroll spy items in the current injector hierarchy.
 *
 * @example
 * ```ts
 * providers: [
 *   provideDfScrollSpyConfig({
 *     errorStatusLabel: 'Contient des erreurs',
 *     warningStatusLabel: 'À vérifier'
 *   })
 * ]
 * ```
 *
 * @since 22.1
 */
export const provideDfScrollSpyConfig = provideDfComponentConfig<DfScrollSpyConfig>(SCROLLSPY_CONFIG_KEY);

const injectScrollSpyConfig = injectDfComponentConfig<DfScrollSpyConfig>(SCROLLSPY_CONFIG_KEY);

/**
 * Injects the writable scroll spy configuration for the current injector.
 *
 * @remarks Call from an injection context outside any reactive computation; retain and read the returned signal reactively.
 *
 * @since 22.1
 */
export const injectDfScrollSpyConfig = () => {
  assertNotInReactiveContext(
    injectDfScrollSpyConfig,
    'Call it outside the reactive context and reuse the returned signal.'
  );
  assertInInjectionContext(injectDfScrollSpyConfig);
  return injectScrollSpyConfig();
};
