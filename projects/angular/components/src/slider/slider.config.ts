import { assertInInjectionContext, assertNotInReactiveContext } from '@angular/core';
import type { SliderProps } from '@design-factory/core/components/slider';
import { injectDfComponentConfig, provideDfComponentConfig } from '@design-factory/angular/internals';

/**
 * Configuration options supported by `provideDfSliderConfig`.
 *
 * These defaults apply to every `DfSlider` and `DfRangeSlider` instance within the providing injector, unless explicitly
 * overridden on the component itself.
 */
export type DfSliderConfig = Pick<SliderProps, 'ariaLabel' | 'ariaValueText'>;

/**
 * Slider config key in the global DF component config.
 */
export const SLIDER_CONFIG_KEY = 'slider' as const;

/**
 * Provides the configuration for the slider component.
 *
 * @example
 * ```ts
 * @Component({
 *   providers: [provideDfSliderConfig({ ariaLabel: () => 'Custom label' })]
 * })
 * export class MyHomeComponent {}
 * ```
 *
 * @param config - Partial configuration or a function that receives the parent configuration and returns a partial configuration.
 *
 * @since 22.0.0
 */
export const provideDfSliderConfig = provideDfComponentConfig<DfSliderConfig>(SLIDER_CONFIG_KEY);

const injectSliderConfig = injectDfComponentConfig<DfSliderConfig>(SLIDER_CONFIG_KEY);

/**
 * Injects the configuration for the slider component.
 *
 * @remarks Call from an injection context outside any reactive computation; retain and read the returned signal reactively.
 *
 * @example
 * ```ts
 * @Component({
 *   providers: [provideDfSliderConfig()]
 * })
 * export class MySliderComponent {
 *   readonly sliderConfig = injectDfSliderConfig();
 * }
 * ```
 *
 * @returns A writable signal containing the slider configuration.
 *
 * @since 22.0.0
 */
export const injectDfSliderConfig = () => {
  assertNotInReactiveContext(
    injectDfSliderConfig,
    'Call it outside the reactive context and reuse the returned signal.'
  );
  assertInInjectionContext(injectDfSliderConfig);
  return injectSliderConfig();
};
