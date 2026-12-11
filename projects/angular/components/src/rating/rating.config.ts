import { assertInInjectionContext, assertNotInReactiveContext } from '@angular/core';
import type { RatingProps } from '@design-factory/core/components/rating';
import { injectDfComponentConfig, provideDfComponentConfig } from '@design-factory/angular/internals';

/**
 * Internationalized defaults supported by {@link provideDfRatingConfig}.
 */
export type DfRatingConfig = Pick<RatingProps, 'ariaLabel' | 'ariaValueText'>;

/** Rating config key in the global DF component config. */
export const RATING_CONFIG_KEY = 'rating' as const;

/**
 * Provides internationalized defaults for rating components in the current injector hierarchy.
 *
 * @example
 * ```ts
 * providers: [
 *   provideDfRatingConfig({
 *     ariaLabel: 'Évaluation',
 *     ariaValueText: (value, max) => `${value} sur ${max}`
 *   })
 * ]
 * ```
 *
 * @since 22.1
 */
export const provideDfRatingConfig = provideDfComponentConfig<DfRatingConfig>(RATING_CONFIG_KEY);

const injectRatingConfig = injectDfComponentConfig<DfRatingConfig>(RATING_CONFIG_KEY);

/**
 * Injects the writable rating configuration for the current injector.
 *
 * @remarks Call from an injection context outside any reactive computation; retain and read the returned signal reactively.
 *
 * @since 22.1
 */
export const injectDfRatingConfig = () => {
  assertNotInReactiveContext(
    injectDfRatingConfig,
    'Call it outside the reactive context and reuse the returned signal.'
  );
  assertInInjectionContext(injectDfRatingConfig);
  return injectRatingConfig();
};
