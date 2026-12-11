import { assertInInjectionContext, assertNotInReactiveContext } from '@angular/core';
import { injectDfComponentConfig, provideDfComponentConfig } from '@design-factory/angular/internals';
import type { AccordionProps } from '@design-factory/core/components/accordion';
/**
 * Configuration options supported by {@link provideDfAccordionConfig}
 */
export type DfAccordionConfig = Pick<AccordionProps, 'animated' | 'ariaToggleButtonLabel'>;

// the key of the accordion config in the global DF config
export const ACCORDION_CONFIG_KEY = 'accordion' as const;

/**
 * Provides the configuration for the accordion component.
 *
 * @example
 * ```ts
 * @Component({
 *   providers: [provideDfAccordionConfig({ animated: false })]
 * })
 * export class MyHomeComponent {}
 * ```
 *
 * @param config - Partial configuration or a function that receives the parent configuration and returns a partial configuration.
 */
export const provideDfAccordionConfig = provideDfComponentConfig<DfAccordionConfig>(ACCORDION_CONFIG_KEY);

const injectAccordionConfig = injectDfComponentConfig<DfAccordionConfig>(ACCORDION_CONFIG_KEY);

/**
 * Injects the configuration for the accordion component.
 *
 * @remarks Call from an injection context outside any reactive computation; retain and read the returned signal reactively.
 *
 * @example
 * ```ts
 * @Component({
 *   providers: [provideDfAccordionConfig()]
 * })
 * export class MyAccordionComponent {
 *   readonly accordionConfig = injectDfAccordionConfig();
 * }
 * ```
 *
 * @returns A writable signal containing the accordion configuration.
 */
export const injectDfAccordionConfig = () => {
  assertNotInReactiveContext(
    injectDfAccordionConfig,
    'Call it outside the reactive context and reuse the returned signal.'
  );
  assertInInjectionContext(injectDfAccordionConfig);
  return injectAccordionConfig();
};
