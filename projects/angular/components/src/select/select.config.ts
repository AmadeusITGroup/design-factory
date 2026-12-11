import { assertInInjectionContext, assertNotInReactiveContext } from '@angular/core';
import type { SelectProps } from '@design-factory/core/components/select';
import { injectDfComponentConfig, provideDfComponentConfig } from '@design-factory/angular/internals';

/**
 * Localizable text defaults for standard selects.
 * Component inputs override these scoped defaults, which override the built-in localized labels.
 * `seeLessLabel`, `overflowLabel`, `selectionLabel` and `tagLabel` apply only to multiple select.
 *
 * @since 23.0
 */
export type DfSelectConfig = Pick<
  SelectProps,
  'ariaClearButtonLabel' | 'seeLessLabel' | 'overflowLabel' | 'selectionLabel' | 'tagLabel'
>;

/**
 * Provides scoped text defaults for both standard select components, merged with their parent configuration.
 *
 * @param config - Partial defaults or a function receiving the parent defaults and returning overrides.
 *
 * @since 23.0
 */
export const provideDfSelectConfig = provideDfComponentConfig<DfSelectConfig>('select');
const injectConfig = injectDfComponentConfig<DfSelectConfig>('select');

/**
 * Injects writable, reactive text defaults for standard selects.
 *
 * Call in an injection context outside a reactive computation, then retain and read the returned signal reactively.
 *
 * @returns A writable signal containing the scoped partial select configuration.
 *
 * @since 23.0
 */
export function injectDfSelectConfig() {
  assertNotInReactiveContext(injectDfSelectConfig);
  assertInInjectionContext(injectDfSelectConfig);
  return injectConfig();
}
