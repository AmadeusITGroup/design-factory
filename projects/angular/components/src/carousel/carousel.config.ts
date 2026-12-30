import { assertInInjectionContext, assertNotInReactiveContext } from '@angular/core';
import { injectDfComponentConfig, provideDfComponentConfig } from '@design-factory/angular/internals';
import type { CarouselProps } from '@design-factory/core/components/carousel';

/**
 * Configuration options supported by {@link provideDfCarouselConfig}.
 *
 * These defaults apply to every `DfCarousel` instance within the providing injector, unless explicitly overridden on
 * the component itself.
 */
export type DfCarouselConfig = Pick<
  CarouselProps,
  | 'animation'
  | 'ariaPrevLabel'
  | 'ariaNextLabel'
  | 'ariaPlayLabel'
  | 'ariaPauseLabel'
  | 'ariaIndicatorLabel'
  | 'ariaSlideLabel'
>;

/** Carousel config key in the global DF component config. */
export const CAROUSEL_CONFIG_KEY = 'carousel' as const;

/**
 * Provides the configuration for the carousel component.
 *
 * @example
 * ```ts
 * providers: [
 *   provideDfCarouselConfig({
 *     ariaPrevLabel: 'Diapositive précédente',
 *     ariaSlideLabel: (index, count) => `${index + 1} sur ${count}`
 *   })
 * ]
 * ```
 *
 * @param config - Partial configuration or a function that receives the parent configuration and returns a partial configuration.
 *
 * @since 23.0
 */
export const provideDfCarouselConfig = provideDfComponentConfig<DfCarouselConfig>(CAROUSEL_CONFIG_KEY);

const injectCarouselConfig = injectDfComponentConfig<DfCarouselConfig>(CAROUSEL_CONFIG_KEY);

/**
 * Injects the configuration for the carousel component.
 *
 * @remarks Call from an injection context outside any reactive computation; retain and read the returned signal reactively.
 *
 * @returns A writable signal containing the carousel configuration.
 *
 * @since 23.0
 */
export const injectDfCarouselConfig = () => {
  assertNotInReactiveContext(
    injectDfCarouselConfig,
    'Call it outside the reactive context and reuse the returned signal.'
  );
  assertInInjectionContext(injectDfCarouselConfig);
  return injectCarouselConfig();
};
