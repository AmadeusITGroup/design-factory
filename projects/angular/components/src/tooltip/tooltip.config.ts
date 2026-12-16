import { assertInInjectionContext, assertNotInReactiveContext } from '@angular/core';
import { injectDfComponentConfig, provideDfComponentConfig } from '@design-factory/angular/internals';
import type { TooltipProps } from '@design-factory/core/components/tooltip';
import type { OverflowTooltipProps } from '@design-factory/core/components/tooltip-overflow';

/**
 * Configuration options supported by `provideDfTooltipConfig`.
 *
 * These defaults apply to every `DfTooltip` and `DfOverflowTooltip` instance within the providing injector, unless explicitly overridden on
 * the directive itself.
 *
 * @since 22.0
 */
export type DfTooltipConfig = Pick<
  TooltipProps & OverflowTooltipProps,
  'animated' | 'openDelay' | 'closeDelay' | 'iconAriaLabel'
>;

/**
 * Tooltip config key in the global DF component config.
 * @since 22.0
 */
export const TOOLTIP_CONFIG_KEY = 'tooltip' as const;

/**
 * Provides the configuration for the tooltip component.
 *
 * @example
 * ```ts
 * @Component({
 *   providers: [provideDfTooltipConfig({ animated: false })]
 * })
 * export class MyHomeComponent {}
 * ```
 *
 * @param config - Partial configuration or a function that receives the parent configuration and returns a partial configuration.
 * @since 22.0
 */
export const provideDfTooltipConfig = provideDfComponentConfig<DfTooltipConfig>(TOOLTIP_CONFIG_KEY);

const injectTooltipConfig = injectDfComponentConfig<DfTooltipConfig>(TOOLTIP_CONFIG_KEY);

/**
 * Injects the configuration for the tooltip component.
 *
 * @remarks Call from an injection context outside any reactive computation; retain and read the returned signal reactively.
 *
 * @example
 * ```ts
 * @Component({
 *   providers: [provideDfTooltipConfig()]
 * })
 * export class MyTooltipComponent {
 *   readonly tooltipConfig = injectDfTooltipConfig();
 * }
 * ```
 *
 * @returns A writable signal containing the tooltip configuration.
 * @since 22.0
 */
export const injectDfTooltipConfig = () => {
  assertNotInReactiveContext(
    injectDfTooltipConfig,
    'Call it outside the reactive context and reuse the returned signal.'
  );
  assertInInjectionContext(injectDfTooltipConfig);
  return injectTooltipConfig();
};
