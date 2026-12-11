import { assertInInjectionContext, assertNotInReactiveContext } from '@angular/core';
import { injectDfComponentConfig, provideDfComponentConfig } from '@design-factory/angular/internals';
import type { ModalProps } from '@design-factory/core/components/modal';

/**
 * Configuration options supported by `provideDfModalConfig`.
 *
 * - `animated` defaults to `true` and can be overridden by the `DfModal.animated` input.
 * - `ariaCloseButtonLabel` defaults to the localized `Close` label and can be overridden by the
 *   `DfModal.ariaCloseButtonLabel` input.
 *
 * These defaults apply to every `DfModal` instance within the providing injector.
 *
 * @since 22.1
 */
export type DfModalConfig = Pick<ModalProps, 'animated' | 'ariaCloseButtonLabel'>;

/**
 * Modal config key in the global DF component config.
 *
 * @since 22.1
 */
export const MODAL_CONFIG_KEY = 'modal' as const;

/**
 * Provides the configuration for the modal component.
 *
 * @example
 * ```ts
 * @Component({
 *   providers: [provideDfModalConfig({ animated: false, ariaCloseButtonLabel: 'Close dialog' })]
 * })
 * export class MyHomeComponent {}
 * ```
 *
 * @param config - Partial configuration or a function that receives the parent configuration and returns a partial configuration.
 *
 * @since 22.1
 */
export const provideDfModalConfig = provideDfComponentConfig<DfModalConfig>(MODAL_CONFIG_KEY);

const injectModalConfig = injectDfComponentConfig<DfModalConfig>(MODAL_CONFIG_KEY);

/**
 * Injects the configuration for the modal component.
 *
 * @remarks Call from an injection context outside any reactive computation; retain and read the returned signal reactively.
 *
 * @example
 * ```ts
 * @Component({
 *   providers: [provideDfModalConfig()]
 * })
 * export class MyModalComponent {
 *   readonly modalConfig = injectDfModalConfig();
 * }
 * ```
 *
 * @returns A writable signal containing the modal configuration.
 *
 * @since 22.1
 */
export const injectDfModalConfig = () => {
  assertNotInReactiveContext(
    injectDfModalConfig,
    'Call it outside the reactive context and reuse the returned signal.'
  );
  assertInInjectionContext(injectDfModalConfig);
  return injectModalConfig();
};
