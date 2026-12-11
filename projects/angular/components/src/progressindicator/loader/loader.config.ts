import { assertInInjectionContext, assertNotInReactiveContext } from '@angular/core';
import type { SafeHtml } from '@angular/platform-browser';
import { injectDfComponentConfig, provideDfComponentConfig } from '@design-factory/angular/internals';

/**
 * Defaults for standalone loaders and the page loader in the providing injector.
 *
 * Note that this type is in the `@design-factory/angular/progressindicator/loader` entry point.
 */
export type DfLoaderConfig = {
  /** Accessible name when no usage-specific label is supplied. */
  ariaLabel?: string;
  /** Decorative SVG icon. */
  icon?: SafeHtml;
};

/**
 * Loader config key in the shared DF component configuration.
 *
 * Note that this constant is in the `@design-factory/angular/progressindicator/loader` entry point.
 */
export const LOADER_CONFIG_KEY = 'loader' as const;

export const DF_LOADER_DEFAULT_ARIA_LABEL = $localize`:@@df.loader.ariaLabel:Loading...`;

/**
 * Provides loader defaults, unless overridden on the component or the first page loader opening.
 *
 * Note that this function is in the `@design-factory/angular/progressindicator/loader` entry point.
 */
export const provideDfLoaderConfig = provideDfComponentConfig<DfLoaderConfig>(LOADER_CONFIG_KEY);

const injectLoaderConfig = injectDfComponentConfig<DfLoaderConfig>(LOADER_CONFIG_KEY);

/**
 * Injects writable loader configuration for the current injector.
 *
 * Note that this function is in the `@design-factory/angular/progressindicator/loader` entry point.
 *
 * @remarks Call outside reactive computations and reuse the returned signal.
 */
export const injectDfLoaderConfig = () => {
  assertNotInReactiveContext(
    injectDfLoaderConfig,
    'Call it outside the reactive context and reuse the returned signal.'
  );
  assertInInjectionContext(injectDfLoaderConfig);
  return injectLoaderConfig();
};
